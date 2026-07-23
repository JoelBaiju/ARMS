from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.reports.models.report import Report


async def get_report(repo, report_id: UUID):
    stmt = select(Report).where(Report.id == report_id, Report.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_reports(repo, limit: int = 50, offset: int = 0):
    stmt = select(Report).where(Report.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()
