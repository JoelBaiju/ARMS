from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID
from datetime import datetime


class AuditLogRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    action: str = Field(min_length=1, max_length=64)
    entity_type: str = Field(min_length=1, max_length=64)
    entity_id: UUID
    actor_id: UUID | None = None
    created_at: datetime
