from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.recovery.models.recovery import RecoveryPlan


async def get_recovery_plan(repo, plan_id: UUID):
    stmt = select(RecoveryPlan).where(RecoveryPlan.id == plan_id, RecoveryPlan.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_recovery_plans(repo, limit: int = 50, offset: int = 0):
    stmt = select(RecoveryPlan).where(RecoveryPlan.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()
