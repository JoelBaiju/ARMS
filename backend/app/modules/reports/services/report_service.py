from __future__ import annotations

from app.core import logging
from app.modules.reports.repositories import report_repository as repo
from app.modules.reports.schemas.report import ReportRequest, ReportRead
from uuid import UUID

logger = logging.logger


class ReportService:
    def __init__(self, db):
        self.db = db

    async def create_report(self, payload: ReportRequest, created_by: str | None = None) -> ReportRead:
        data = payload.model_dump()
        data.pop("start_date", None)
        data.pop("end_date", None)
        entity = repo.Report(**data, created_by=created_by)
        self.db.add(entity)
        await self.db.commit()
        await self.db.refresh(entity)
        logger.info("report_created report_id=%s type=%s", entity.id, entity.report_type)
        return ReportRead.model_validate(entity)

    async def get_report(self, report_id: UUID) -> ReportRead | None:
        entity = await repo.get_report(self.db, report_id)
        if not entity:
            return None
        return ReportRead.model_validate(entity)
