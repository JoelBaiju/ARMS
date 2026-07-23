from __future__ import annotations

from pydantic import BaseModel, Field
from app.core import constants
from datetime import datetime
from uuid import UUID


class ReturnBase(BaseModel):
    customer_id: str = Field(min_length=1, max_length=64)
    order_id: str | None = Field(default=None, max_length=64)
    disposition: str | None = Field(default=None, max_length=64)
    value_estimate: float | None = Field(default=None, ge=0)
    resolution_notes: str | None = Field(default=None, max_length=255)


class ReturnCreate(ReturnBase):
    pass


class ReturnUpdate(ReturnBase):
    customer_id: str | None = Field(default=None, min_length=1, max_length=64)
    status: str | None = Field(default=None, max_length=32)


class ReturnRead(ReturnBase):
    id: UUID
    return_reference: str
    status: str
    received_at: datetime
    created_by: str | None = None
    updated_by: str | None = None

    model_config = {"from_attributes": True}
