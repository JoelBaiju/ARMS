from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.inventory.models.inventory import InventoryItem


async def get_inventory_item(repo, item_id: UUID):
    stmt = select(InventoryItem).where(InventoryItem.id == item_id, InventoryItem.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_inventory_items(repo, limit: int = 50, offset: int = 0):
    stmt = select(InventoryItem).where(InventoryItem.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()
