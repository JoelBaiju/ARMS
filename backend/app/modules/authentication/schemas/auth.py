from pydantic import BaseModel, Field, ConfigDict
from app.core import constants


class LoginRequest(BaseModel):
    email: str = Field(min_length=1)
    password: str = Field(min_length=8, max_length=128)


class TokenResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    access_token: str
    token_type: str = "bearer"
    expires_in: int


class AuthMeResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    email: str
    first_name: str
    last_name: str
    status: constants.UserStatus
    roles: list[str] = []
