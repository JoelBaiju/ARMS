from __future__ import annotations

from app.core import logging
from app.modules.ai.repositories import ai_repository as repo
from app.modules.ai.schemas.ai import AIResultCreate, AIResultRead
from uuid import UUID

logger = logging.logger


class AIService:
    def __init__(self, db):
        self.db = db

    async def create_result(self, payload: AIResultCreate) -> AIResultRead:
        data = payload.model_dump()
        entity = repo.AIResult(**data)
        self.db.add(entity)
        await self.db.commit()
        await self.db.refresh(entity)
        logger.info("ai_result_created result_id=%s", entity.id)
        return AIResultRead.model_validate(entity)

    async def get_result(self, result_id: UUID) -> AIResultRead | None:
        entity = await repo.get_ai_result(self.db, result_id)
        if not entity:
            return None
        return AIResultRead.model_validate(entity)
