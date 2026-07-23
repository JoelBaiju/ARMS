from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from app.core import constants
from datetime import datetime
from uuid import UUID


class InspectionBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    inspector_id: str | None = Field(default=None, max_length=64)
    condition: str | None = Field(default=None, max_length=64)
    damage_summary: str | None = Field(default=None, max_length=255)
    action_required: str | None = Field(default=None, max_length=64)
    confidence: float | None = Field(default=None, ge=0, le=1)
    reviewed_by: str | None = Field(default=None, max_length=64)
    review_notes: str | None = Field(default=None, max_length=255)


class InspectionCreate(InspectionBase):
    model_config = ConfigDict(from_attributes=True)
    pass


class InspectionRead(InspectionBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    return_id: UUID
    reviewed_by_human: str
    reviewed_at: datetime | None = None
    created_at: datetime
    updated_at: datetime | None = None
