from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.reports.schemas.report import ReportRequest, ReportRead
from app.modules.reports.services import report_service


router = APIRouter()


@router.post("/reports", response_model=ReportRead, status_code=status.HTTP_201_CREATED)
async def create_report(payload: ReportRequest, db: AsyncSession = Depends(get_db)):
    svc = report_service.ReportService(db)
    return await svc.create_report(payload, created_by="test-user")


@router.get("/reports/{report_id}", response_model=ReportRead)
async def get_report(report_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = report_service.ReportService(db)
    result = await svc.get_report(report_id)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"code": "NOT_FOUND", "message": "Report not found"})
    return result
