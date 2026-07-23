from __future__ import annotations

from app.core import logging
from app.modules.inventory.repositories import inventory_repository as repo
from app.modules.inventory.schemas.inventory import InventoryItemCreate, InventoryItemRead
from uuid import UUID

logger = logging.logger


class InventoryService:
    def __init__(self, db):
        self.db = db

    async def create_inventory_item(self, payload: InventoryItemCreate) -> InventoryItemRead:
        data = payload.model_dump()
        item = repo.InventoryItem(**data)
        self.db.add(item)
        await self.db.commit()
        await self.db.refresh(item)
        logger.info("inventory_item_created item_id=%s", item.id)
        return InventoryItemRead.model_validate(item)

    async def get_inventory_item(self, item_id: UUID) -> InventoryItemRead | None:
        entity = await repo.get_inventory_item(self.db, item_id)
        if not entity:
            return None
        return InventoryItemRead.model_validate(entity)
