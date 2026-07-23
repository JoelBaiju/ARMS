from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.inventory.schemas.inventory import InventoryItemCreate, InventoryItemRead
from app.modules.inventory.services import inventory_service


router = APIRouter()


@router.post("/inventory/items", response_model=InventoryItemRead, status_code=status.HTTP_201_CREATED)
async def create_inventory_item(payload: InventoryItemCreate, db: AsyncSession = Depends(get_db)):
    svc = inventory_service.InventoryService(db)
    return await svc.create_inventory_item(payload)


@router.get("/inventory/items/{item_id}", response_model=InventoryItemRead)
async def get_inventory_item(item_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = inventory_service.InventoryService(db)
    result = await svc.get_inventory_item(item_id)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"code": "NOT_FOUND", "message": "Inventory item not found"})
    return result
