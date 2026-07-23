from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID
from datetime import datetime


class AIResultBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    engine: str = Field(min_length=1, max_length=64)
    result: str = Field(min_length=1, max_length=120)
    confidence: float | None = Field(default=None, ge=0, le=1)


class AIResultCreate(AIResultBase):
    return_id: UUID | None = None


class AIResultRead(AIResultBase):
    id: UUID
    return_id: UUID | None = None
    created_at: datetime
