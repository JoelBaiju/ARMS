from __future__ import annotations

from uuid import UUID
from pydantic import BaseModel, Field, ConfigDict

from app.modules.inspection.schemas.inspection_media import (
    DetectionRead,
    OCRTextRead,
)


class InspectionReadExtended(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    return_id: UUID
    inspector_id: str | None = None
    condition: str | None = None
    damage_summary: str | None = None
    action_required: str | None = None
    confidence: float | None = None
    reviewed_by_human: str
    reviewed_at: datetime | None = None
    created_at: datetime
    updated_at: datetime | None = None
    media: list[MediaRead] = Field(default_factory=list)


class MediaRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    inspection_id: UUID
    storage_path: str
    mime_type: str
    width: str | None = None
    height: str | None = None
    checksum: str | None = None
    captured_at: datetime
    detections: list[DetectionRead] = Field(default_factory=list)
    ocr_texts: list[OCRTextRead] = Field(default_factory=list)


class ReturnReadForInspection(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    return_reference: str
    status: str


class ReturnNotFoundError(Exception):
    pass


class SaveUploadError(Exception):
    pass


class CVModelLoadError(Exception):
    pass
