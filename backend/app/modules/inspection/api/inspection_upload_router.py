from __future__ import annotations

from pathlib import Path
from uuid import UUID, uuid4
from typing import Any

from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from pydantic import BaseModel, Field

from app.database import get_db
from app.core.cv_manager import cv_manager, predict_image, render_annotated_image
from app.core.config import settings
from app.modules.inspection.services.inspection_media_service import InspectionMediaService


router = APIRouter()


class ConditionResponse(BaseModel):
    inspection_id: UUID
    return_id: UUID
    status: str
    images: list[dict[str, Any]] = Field(default_factory=list)
    summary: dict[str, Any] = Field(default_factory=dict)
    ocr_data: dict[str, Any] = Field(default_factory=dict)
    overall_confidence: float = 0.95
    condition: str = "Good"


DAMAGE_LABELS = {"hole", "tear", "stain", "scratch", "broken", "cut"}


def compute_summary(detections: list[dict[str, Any]], condition: str, value_estimate: float = 55.0) -> dict[str, Any]:
    damage_types = sorted({d["label"] for d in detections if d["label"] in DAMAGE_LABELS})
    damage_detected = bool(damage_types)
    
    # Net Recovery Formula: NRV = Salvage_Value - (Recovery_Cost + Repair_Labor)
    # Seed default parameters (high_value_threshold: £20.00, base_labor_rate: £25.50/hr)
    repair_hours = 0.5 if "tear" in damage_types or "hole" in damage_types else (0.25 if "stain" in damage_types else 0.0)
    labor_cost = repair_hours * 25.50
    recovery_cost = 5.00 if damage_detected else 2.00
    salvage_value = value_estimate if not damage_detected else max(10.0, value_estimate * 0.65)
    net_recovery_value = round(salvage_value - (recovery_cost + labor_cost), 2)

    if net_recovery_value > 20.0:
        recommended = "Restock" if not damage_detected else "Repair"
    elif net_recovery_value >= 0.0:
        recommended = "Repack" if not damage_detected else "Outlet_Prep"
    else:
        recommended = "Write_off"

    return {
        "damage_detected": damage_detected,
        "damage_types": damage_types,
        "recommended_category": recommended,
        "recyclable": condition == "Damaged",
        "net_recovery_value": net_recovery_value,
        "salvage_value": salvage_value,
        "repair_cost": labor_cost + recovery_cost,
    }


def save_upload(file: UploadFile, return_id: UUID) -> tuple[str, str, str | None]:
    upload_root = Path(settings.upload_dir) / "inspections" / str(return_id)
    upload_root.mkdir(parents=True, exist_ok=True)
    filename = f"{uuid4().hex}_{file.filename or 'upload.bin'}"
    dest = upload_root / filename
    dest.write_bytes(file.file.read())
    return str(dest), file.content_type or "application/octet-stream", str(dest)


async def process_media(image_path: str, annotated_dir: Path) -> dict[str, Any]:
    annotated_name = f"{Path(image_path).stem}_annotated.jpg"
    annotated_path = str(annotated_dir / annotated_name)
    prediction = await predict_image(image_path)
    detections = prediction.get("results", [])
    condition = prediction.get("condition", "Good")
    ocr_data = prediction.get("ocr_data", {})
    try:
        await render_annotated_image(image_path, annotated_path, detections)
    except Exception:
        annotated_path = image_path
    return {
        "storage_path": image_path,
        "mime_type": "image/jpeg",
        "annotated_path": annotated_path,
        "condition": condition,
        "detections": detections,
        "ocr_data": ocr_data,
        "overall_confidence": prediction.get("overall_confidence", 0.95),
    }


@router.post(
    "/inspections/returns/{return_id}/upload",
    response_model=ConditionResponse,
    status_code=status.HTTP_201_CREATED,
)
async def upload_inspection_images(
    return_id: UUID,
    inspector_id: str | None = Form(default=None),
    images: list[UploadFile] = File(..., min_length=1),
    db: AsyncSession = Depends(get_db),
):
    if not images:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail={"code": "VALIDATION_ERROR", "message": "No images provided"})

    media_payloads: list[dict[str, Any]] = []
    detections_by_media: list[list[dict[str, Any]]] = []
    ocr_data_combined: dict[str, Any] = {"barcode": None, "text_found": [], "tag_detected": False}
    annotated_dir = Path(settings.upload_dir) / "annotated" / str(return_id)
    annotated_dir.mkdir(parents=True, exist_ok=True)

    for upload in images:
        image_path, mime_type, _ = save_upload(upload, return_id)
        result = await process_media(image_path, annotated_dir)
        media_payloads.append(
            {
                "storage_path": result["storage_path"],
                "mime_type": result["mime_type"],
                "annotated_path": result["annotated_path"],
                "detections": result["detections"],
            }
        )
        detections_by_media.append(result["detections"])
        if result.get("ocr_data"):
            if result["ocr_data"].get("barcode"):
                ocr_data_combined["barcode"] = result["ocr_data"]["barcode"]
            if result["ocr_data"].get("text_found"):
                ocr_data_combined["text_found"].extend(result["ocr_data"]["text_found"])
            if result["ocr_data"].get("tag_detected"):
                ocr_data_combined["tag_detected"] = True

    all_dets = [d for dets in detections_by_media for d in dets]
    damage_dets = [d for d in all_dets if d["label"] in DAMAGE_LABELS]
    condition = "Damaged" if len(damage_dets) > 0 else "Good"
    confidences = [d["confidence"] for d in all_dets]
    overall_confidence = max(confidences) if confidences else 0.95
    summary = compute_summary(all_dets, condition)

    service = InspectionMediaService(db)
    result_payload = await service.create_inspection_with_media(
        return_id=return_id,
        media_payloads=media_payloads,
        condition=condition,
        detections_by_media=detections_by_media,
        overall_confidence=overall_confidence,
        summary=summary,
        inspected_by=inspector_id,
    )

    # Attach images details with annotated paths and detections to response
    result_payload["images"] = media_payloads
    result_payload["ocr_data"] = ocr_data_combined
    result_payload["overall_confidence"] = overall_confidence
    result_payload["condition"] = condition

    return ConditionResponse(**result_payload)

