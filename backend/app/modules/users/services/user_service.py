from __future__ import annotations

from app.core import logging
from app.modules.users.repositories import user_repository as repo
from app.modules.users.schemas.user import UserCreate, UserRead
from uuid import UUID

logger = logging.logger


class UserService:
    def __init__(self, db):
        self.db = db

    async def get_user(self, user_id: UUID) -> UserRead | None:
        entity = await repo.get_user(self.db, user_id)
        if not entity:
            return None
        return UserRead.model_validate(entity)

    async def create_user(self, payload: UserCreate) -> UserRead:
        data = payload.model_dump()
        entity = await repo.create_user(self.db, data)
        logger.info("user_created user_id=%s", entity.id)
        return UserRead.model_validate(entity)
