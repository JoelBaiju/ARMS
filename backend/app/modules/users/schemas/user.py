from __future__ import annotations

from pydantic import BaseModel, Field, ConfigDict, EmailStr
from uuid import UUID
from datetime import datetime
from app.core import constants


class UserBase(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    email: EmailStr
    first_name: str = Field(min_length=1, max_length=64)
    last_name: str = Field(min_length=1, max_length=64)


class UserCreate(UserBase):
    model_config = ConfigDict(from_attributes=True)
    pass


class UserRead(UserBase):
    model_config = ConfigDict(from_attributes=True)

    id: UUID
    status: constants.UserStatus
    created_at: datetime
    updated_at: datetime | None = None
