from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.audit.models.audit_log import AuditLog


async def get_audit_log(repo, log_id: UUID):
    stmt = select(AuditLog).where(AuditLog.id == log_id, AuditLog.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_audit_logs(repo, limit: int = 50, offset: int = 0):
    stmt = select(AuditLog).where(AuditLog.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()
