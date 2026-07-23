from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.inspection.models.inspection import Inspection


async def get_inspection(repo, inspection_id: UUID):
    stmt = select(Inspection).where(Inspection.id == inspection_id, Inspection.deleted_at.is_(None))
    result = await repo.execute(stmt)
    return result.scalar_one_or_none()


async def list_inspections(repo, return_id: UUID | None = None, limit: int = 50, offset: int = 0):
    stmt = select(Inspection).where(Inspection.deleted_at.is_(None))
    if return_id is not None:
        stmt = stmt.where(Inspection.return_id == return_id)
    stmt = stmt.limit(limit).offset(offset)
    result = await repo.execute(stmt)
    return result.scalars().all()
