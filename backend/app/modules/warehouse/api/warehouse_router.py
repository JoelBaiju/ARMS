from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.warehouse.schemas.warehouse import WarehouseItemCreate, WarehouseItemRead
from app.modules.warehouse.services import warehouse_service


router = APIRouter()


@router.post("/warehouse/items", response_model=WarehouseItemRead, status_code=status.HTTP_201_CREATED)
async def create_warehouse_item(payload: WarehouseItemCreate, db: AsyncSession = Depends(get_db)):
    svc = warehouse_service.WarehouseService(db)
    return await svc.create_warehouse_item(payload)


@router.get("/warehouse/items/{item_id}", response_model=WarehouseItemRead)
async def get_warehouse_item(item_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = warehouse_service.WarehouseService(db)
    result = await svc.get_warehouse_item(item_id)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"code": "NOT_FOUND", "message": "Warehouse item not found"})
    return result
