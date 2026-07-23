from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.ai.models.ai_result import AIResult


async def get_ai_result(repo, result_id: UUID):
    stmt = select(AIResult).where(AIResult.id == result_id, AIResult.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_ai_results(repo, limit: int = 50, offset: int = 0):
    stmt = select(AIResult).where(AIResult.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()
