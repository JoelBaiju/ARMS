from __future__ import annotations

from uuid import UUID
from sqlalchemy import select
from app.modules.warehouse.models.warehouse import WarehouseItem


async def get_warehouse_item(repo, item_id: UUID):
    stmt = select(WarehouseItem).where(WarehouseItem.id == item_id, WarehouseItem.deleted_at.is_(None))
    result = await repo.session.execute(stmt)
    return result.scalar_one_or_none()


async def list_warehouse_items(repo, limit: int = 50, offset: int = 0):
    stmt = select(WarehouseItem).where(WarehouseItem.deleted_at.is_(None)).limit(limit).offset(offset)
    result = await repo.session.execute(stmt)
    return result.scalars().all()
