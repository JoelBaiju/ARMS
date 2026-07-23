from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID
from datetime import datetime


class NotificationBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    channel: str = Field(min_length=1, max_length=32)
    subject: str = Field(min_length=1, max_length=120)
    body: str = Field(min_length=1, max_length=500)


class NotificationCreate(NotificationBase):
    model_config = ConfigDict(from_attributes=True)
    recipient_id: UUID | None = None


class NotificationRead(NotificationBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    recipient_id: UUID | None = None
    created_at: datetime
    read_at: datetime | None = None
