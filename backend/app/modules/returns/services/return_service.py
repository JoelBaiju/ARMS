from __future__ import annotations

from uuid import UUID
from sqlalchemy import select, func
from app.modules.returns.models.return_model import ReturnModel
from app.modules.returns.schemas.returns import ReturnCreate, ReturnRead


class ReturnService:
    def __init__(self, db):
        self.db = db

    async def create_return(self, payload: ReturnCreate, created_by: str | None = None) -> dict:
        return_ref = await self._generate_reference()
        data = payload.model_dump()
        entity = ReturnModel(
            return_reference=return_ref,
            customer_id=data["customer_id"],
            order_id=data.get("order_id"),
            status="received",
            created_by=created_by,
        )
        self.db.add(entity)
        await self.db.commit()
        await self.db.refresh(entity)
        validated = ReturnRead.model_validate(entity)
        return validated.model_dump(mode="json")

    async def list_returns(self) -> list[ReturnRead]:
        result = await self.db.execute(select(ReturnModel).order_by(ReturnModel.received_at.desc()))
        entities = result.scalars().all()
        return [ReturnRead.model_validate(entity) for entity in entities]

    async def get_return(self, return_id: UUID) -> ReturnRead | None:
        result = await self.db.execute(select(ReturnModel).where(ReturnModel.id == return_id))
        entity = result.scalar_one_or_none()
        if not entity:
            return None
        return ReturnRead.model_validate(entity)

    async def _generate_reference(self) -> str:
        count = await self.db.execute(select(func.count()).select_from(ReturnModel))
        total = count.scalar() or 0
        return f"RET-{total + 1:04d}"
