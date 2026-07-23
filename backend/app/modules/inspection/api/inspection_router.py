from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.inspection.schemas.inspection import InspectionCreate, InspectionRead
from app.modules.inspection.services import inspection_service
from app.core.exceptions import NotFoundError


router = APIRouter()


@router.post("/inspections/returns/{return_id}", response_model=InspectionRead, status_code=status.HTTP_201_CREATED)
async def create_inspection(return_id: UUID, payload: InspectionCreate, db: AsyncSession = Depends(get_db)):
    svc = inspection_service.InspectionService(db)
    return await svc.create_inspection(return_id, payload, created_by="test-inspector")


@router.get("/inspections/{inspection_id}", response_model=InspectionRead)
async def get_inspection(inspection_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = inspection_service.InspectionService(db)
    result = await svc.get_inspection(inspection_id)
    if not result:
        raise NotFoundError("Inspection not found")
    return result
