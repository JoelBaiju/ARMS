from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.recovery.schemas.recovery import RecoveryPlanCreate, RecoveryPlanRead
from app.modules.recovery.services import recovery_service


router = APIRouter()


@router.post("/recovery/plans", response_model=RecoveryPlanRead, status_code=status.HTTP_201_CREATED)
async def create_recovery_plan(payload: RecoveryPlanCreate, db: AsyncSession = Depends(get_db)):
    svc = recovery_service.RecoveryService(db)
    return await svc.create_plan(payload)


@router.get("/recovery/plans/{plan_id}", response_model=RecoveryPlanRead)
async def get_recovery_plan(plan_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = recovery_service.RecoveryService(db)
    result = await svc.get_plan(plan_id)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"code": "NOT_FOUND", "message": "Recovery plan not found"})
    return result
