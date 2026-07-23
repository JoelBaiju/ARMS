from __future__ import annotations

from app.core import logging
from app.modules.recovery.repositories import recovery_repository as repo
from app.modules.recovery.schemas.recovery import RecoveryPlanCreate, RecoveryPlanRead
from uuid import UUID

logger = logging.logger


class RecoveryService:
    def __init__(self, db):
        self.db = db

    async def create_plan(self, payload: RecoveryPlanCreate) -> RecoveryPlanRead:
        data = payload.model_dump()
        entity = repo.RecoveryPlan(**data)
        self.db.add(entity)
        await self.db.commit()
        await self.db.refresh(entity)
        logger.info("recovery_plan_created plan_id=%s", entity.id)
        return RecoveryPlanRead.model_validate(entity)

    async def get_plan(self, plan_id: UUID) -> RecoveryPlanRead | None:
        entity = await repo.get_recovery_plan(self.db, plan_id)
        if not entity:
            return None
        return RecoveryPlanRead.model_validate(entity)
