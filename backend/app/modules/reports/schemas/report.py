from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict
from uuid import UUID
from datetime import datetime
from enum import Enum


class ReportType(str, Enum):
    returns = "returns"
    inventory = "inventory"
    recovery = "recovery"


class ReportRequest(BaseModel):
    report_type: ReportType
    start_date: datetime
    end_date: datetime


class ReportRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    report_type: ReportType
    url: str | None = None
    created_at: datetime
