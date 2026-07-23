from __future__ import annotations

from app.core import logging
from app.modules.audit.repositories import audit_repository as repo
from app.modules.audit.schemas.audit import AuditLogRead
from uuid import UUID

logger = logging.logger


class AuditService:
    def __init__(self, db):
        self.db = db

    async def record(self, action: str, entity_type: str, entity_id: UUID, actor_id: UUID | None = None) -> AuditLogRead:
        entity = repo.AuditLog(
            action=action,
            entity_type=entity_type,
            entity_id=entity_id,
            actor_id=actor_id,
        )
        self.db.add(entity)
        await self.db.commit()
        await self.db.refresh(entity)
        logger.info("audit_recorded action=%s entity_type=%s entity_id=%s", action, entity_type, entity_id)
        return AuditLogRead.model_validate(entity)

    async def get_log(self, log_id: UUID) -> AuditLogRead | None:
        entity = await repo.get_audit_log(self.db, log_id)
        if not entity:
            return None
        return AuditLogRead.model_validate(entity)
