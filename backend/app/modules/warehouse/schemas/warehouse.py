from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID
from datetime import datetime


class WarehouseItemBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    location_code: str = Field(min_length=1, max_length=64)
    quantity: int = Field(ge=0)


class WarehouseItemCreate(WarehouseItemBase):
    model_config = ConfigDict(from_attributes=True)
    return_id: UUID | None = None


class WarehouseItemRead(WarehouseItemBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    return_id: UUID | None = None
    updated_at: datetime | None = None
