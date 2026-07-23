from datetime import datetime
from app.core import security, constants
from app.core.exceptions import AuthenticationError


async def authenticate_user(repo, email: str, password: str):
    user = await repo.get_user_by_email(email)
    if not user or not security.verify_password(password, user.password_hash):
        raise AuthenticationError("Invalid credentials.")
    if user.status != constants.UserStatus.active:
        raise AuthenticationError("Account is not active.")
    return user


def build_token(user_id: str) -> dict:
    access_token = security.create_access_token({"sub": str(user_id)})
    return {"access_token": access_token, "token_type": "bearer"}
