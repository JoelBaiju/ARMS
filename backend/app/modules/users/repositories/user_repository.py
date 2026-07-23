from __future__ import annotations

from uuid import UUID
from sqlalchemy import select, insert
from app.modules.authentication.models.user import User
from app.core import constants


async def get_user(repo, user_id: UUID):
    stmt = select(User).where(User.id == user_id, User.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def get_user_by_email(repo, email: str):
    stmt = select(User).where(User.email == email, User.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_users(repo, limit: int = 50, offset: int = 0):
    stmt = select(User).where(User.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()


async def create_user(repo, payload):
    stmt = insert(User).values(**payload).returning(User.id)
    result = await repo.session.execute(stmt)
    await repo.session.commit()
    user_id = result.scalar_one()
    return await get_user(repo, user_id)
