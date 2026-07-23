from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.notifications.models.notification import Notification


async def get_notification(repo, notification_id: UUID):
    stmt = select(Notification).where(Notification.id == notification_id, Notification.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_notifications(repo, limit: int = 50, offset: int = 0):
    stmt = select(Notification).where(Notification.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()
