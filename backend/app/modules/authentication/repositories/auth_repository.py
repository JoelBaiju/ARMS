from sqlalchemy.ext.asyncio import AsyncSession
from app.modules.authentication.models.user import User
from app.core import constants
from sqlalchemy import select
from app.core.exceptions import AuthenticationError, PermissionDeniedError


class AuthRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_user_by_email(self, email: str) -> User | None:
        result = await self.db.execute(select(User).where(User.email == email))
        return result.scalar_one_or_none()

    async def get_active_user_by_id(self, user_id) -> User | None:
        result = await self.db.execute(
            select(User).where(User.id == user_id, User.deleted_at.is_(None))
        )
        return result.scalar_one_or_none()
