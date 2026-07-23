from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.audit.schemas.audit import AuditLogRead
from app.modules.audit.services import audit_service


router = APIRouter()


@router.get("/audit/logs/{log_id}", response_model=AuditLogRead)
async def get_audit_log(log_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = audit_service.AuditService(db)
    result = await svc.get_log(log_id)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"code": "NOT_FOUND", "message": "Audit log not found"})
    return result
