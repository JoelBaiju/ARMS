from __future__ import annotations

from app.core import logging
from app.modules.warehouse.repositories import warehouse_repository as repo
from app.modules.warehouse.schemas.warehouse import WarehouseItemCreate, WarehouseItemRead
from uuid import UUID

logger = logging.logger


class WarehouseService:
    def __init__(self, db):
        self.db = db

    async def create_warehouse_item(self, payload: WarehouseItemCreate) -> WarehouseItemRead:
        data = payload.model_dump()
        item = repo.WarehouseItem(**data)
        self.db.add(item)
        await self.db.commit()
        await self.db.refresh(item)
        logger.info("warehouse_item_created item_id=%s", item.id)
        return WarehouseItemRead.model_validate(item)

    async def get_warehouse_item(self, item_id: UUID) -> WarehouseItemRead | None:
        entity = await repo.get_warehouse_item(self.db, item_id)
        if not entity:
            return None
        return WarehouseItemRead.model_validate(entity)
