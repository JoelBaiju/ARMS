from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID
from datetime import datetime
from decimal import Decimal


class RecoveryPlanBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    disposition: str = Field(min_length=1, max_length=32)
    value_estimate: Decimal = Field(ge=0)
    approved: bool = False


class RecoveryPlanCreate(RecoveryPlanBase):
    model_config = ConfigDict(from_attributes=True)
    return_id: UUID


class RecoveryPlanUpdate(RecoveryPlanBase):
    model_config = ConfigDict(from_attributes=True)
    pass


class RecoveryPlanRead(RecoveryPlanBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    return_id: UUID
    created_at: datetime
    updated_at: datetime | None = None
