from __future__ import annotations

from app.core import logging
from app.modules.notifications.repositories import notification_repository as repo
from app.modules.notifications.schemas.notification import NotificationCreate, NotificationRead
from uuid import UUID

logger = logging.logger


class NotificationService:
    def __init__(self, db):
        self.db = db

    async def create_notification(self, payload: NotificationCreate) -> NotificationRead:
        data = payload.model_dump()
        entity = repo.Notification(**data)
        self.db.add(entity)
        await self.db.commit()
        await self.db.refresh(entity)
        logger.info("notification_created notification_id=%s", entity.id)
        return NotificationRead.model_validate(entity)

    async def get_notification(self, notification_id: UUID) -> NotificationRead | None:
        entity = await repo.get_notification(self.db, notification_id)
        if not entity:
            return None
        return NotificationRead.model_validate(entity)
