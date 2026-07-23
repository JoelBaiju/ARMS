from __future__ import annotations

from pathlib import Path
from typing import Any
from uuid import UUID

from app.core import logging
from app.modules.inspection.repositories import inspection_media_repository as repo

logger = logging.logger


class InspectionMediaService:
    def __init__(self, db):
        self.db = db

    async def create_inspection_with_media(
        self,
        return_id: UUID,
        media_payloads: list[dict[str, Any]],
        condition: str,
        detections_by_media: list[dict[str, Any]],
        overall_confidence: float,
        summary: dict[str, Any],
        inspected_by: str | None = None,
    ) -> dict[str, Any]:
        # Create inspection
        from app.modules.inspection.models.inspection import Inspection
        from app.modules.inspection.schemas.inspection import InspectionRead
        from datetime import datetime
        from app.core import constants

        inspection = Inspection(
            return_id=return_id,
            inspector_id=inspected_by,
            condition=condition,
            confidence=overall_confidence,
            damage_summary=summary.get("damage_types", [])[:1].__repr__(),
            reviewed_by_human="false",
        )
        self.db.add(inspection)
        await self.db.flush()

        inspection_id = inspection.id
        images_results = []

        for idx, media_payload in enumerate(media_payloads):
            media_entity = repo.InspectionMedia(
                inspection_id=inspection_id,
                storage_path=media_payload["storage_path"],
                mime_type=media_payload.get("mime_type", "image/jpeg"),
                width=media_payload.get("width"),
                height=media_payload.get("height"),
                checksum=media_payload.get("checksum"),
            )
            self.db.add(media_entity)
            await self.db.flush()

            detections = detections_by_media[idx] if idx < len(detections_by_media) else []
            detection_entities = []
            for det in detections:
                x1, y1, x2, y2 = det["bbox"]
                detection_entities.append(
                    repo.Detection(
                        media_id=media_entity.id,
                        label=det["label"],
                        confidence=f"{det['confidence']:.6f}",
                        bbox_x1=f"{x1:.6f}",
                        bbox_y1=f"{y1:.6f}",
                        bbox_x2=f"{x2:.6f}",
                        bbox_y2=f"{y2:.6f}",
                    )
                )
            if detection_entities:
                self.db.add_all(detection_entities)

            annotated_path = media_payload.get("annotated_path")
            images_results.append(
                {
                    "image_path": media_payload["storage_path"],
                    "detections": detections,
                    "condition": condition,
                    "overall_confidence": overall_confidence,
                    "annotated_image": annotated_path,
                }
            )

        await self.db.commit()
        await self.db.refresh(inspection)

        logger.info("inspection_media_created inspection_id=%s images=%s", inspection_id, len(media_payloads))

        return {
            "inspection_id": inspection_id,
            "return_id": return_id,
            "status": "completed",
            "images": images_results,
            "summary": summary,
        }
