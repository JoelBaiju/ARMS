from __future__ import annotations

from app.core import logging
from app.modules.inspection.repositories import inspection_repository as repo
from app.modules.inspection.schemas.inspection import InspectionCreate, InspectionRead
from uuid import UUID
from datetime import datetime

logger = logging.logger


class InspectionService:
    def __init__(self, db):
        self.db = db

    async def create_inspection(self, return_id: UUID, payload: InspectionCreate, created_by: str | None = None) -> InspectionRead:
        data = payload.model_dump()
        entity = repo.Inspection(
            return_id=return_id,
            inspector_id=data.get("inspector_id"),
            condition=data.get("condition"),
            damage_summary=data.get("damage_summary"),
            action_required=data.get("action_required"),
            confidence=data.get("confidence"),
            reviewed_by_human="true",
            reviewed_at=datetime.utcnow(),
            reviewed_by=data.get("reviewed_by"),
            review_notes=data.get("review_notes"),
        )
        self.db.add(entity)
        await self.db.commit()
        await self.db.refresh(entity)
        logger.info("inspection_created return_id=%s", return_id)
        return InspectionRead.model_validate(entity)

    async def get_inspection(self, inspection_id: UUID) -> InspectionRead | None:
        entity = await repo.get_inspection(self.db, inspection_id)
        if not entity:
            return None
        return InspectionRead.model_validate(entity)
