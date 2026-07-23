from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.returns.models.return_model import ReturnModel


async def get_return(repo, return_id: UUID):
    print('BEGIN return_repo.get_return')
    stmt = select(ReturnModel).where(ReturnModel.id == return_id, ReturnModel.deleted_at.is_(None))
    print('BEGIN return_repo.execute')
    result = await repo.execute(stmt)
    print('END return_repo.execute')
    print('END return_repo.get_return')
    return result.scalar_one_or_none()


async def list_returns(repo, limit: int = 50, offset: int = 0):
    stmt = select(ReturnModel).where(ReturnModel.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.execute(stmt)
    return result.scalars().all()
