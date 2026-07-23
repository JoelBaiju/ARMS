from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from datetime import datetime
from uuid import UUID


class OCRTextBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    text: str
    confidence: float = Field(ge=0, le=1)


class OCRTextRead(OCRTextBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    media_id: UUID
    created_at: datetime


class DetectionBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    label: str = Field(min_length=1, max_length=64)
    confidence: float = Field(ge=0, le=1)
    bbox: list[float] = Field(min_length=4, max_length=4)


class DetectionRead(DetectionBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    media_id: UUID
    created_at: datetime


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


class InspectionImageResult(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    image_path: str
    detections: list[DetectionRead] = Field(default_factory=list)
    condition: str | None = None
    overall_confidence: float | None = None
    ocr_text: str | None = None
    annotated_image: str | None = None


class InspectionResult(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    inspection_id: UUID
    return_id: UUID
    status: str
    images: list[InspectionImageResult] = Field(default_factory=list)
    summary: dict = Field(default_factory=dict)


class InspectionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    return_id: UUID
    reviewed_by_human: str
    reviewed_at: datetime | None = None
    created_at: datetime
    updated_at: datetime | None = None
