from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, status
from sqlalchemy.ext.asyncio import AsyncSession
from pydantic import BaseModel
from app.database import get_db
from app.modules.returns.schemas.returns import ReturnCreate, ReturnRead
from app.modules.returns.services import return_service
from app.core.exceptions import NotFoundError


router = APIRouter()


class MessageResponse(BaseModel):
    message: str


@router.post("/returns", status_code=status.HTTP_201_CREATED)
async def create_return(payload: ReturnCreate, db: AsyncSession = Depends(get_db)):
    svc = return_service.ReturnService(db)
    data = await svc.create_return(payload, created_by="test-user")
    return data


@router.get("/returns", response_model=list[ReturnRead])
async def list_returns(db: AsyncSession = Depends(get_db)):
    svc = return_service.ReturnService(db)
    return await svc.list_returns()


@router.get("/returns/{return_id}")
async def get_return(return_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = return_service.ReturnService(db)
    data = await svc.get_return(return_id)
    if not data:
        raise NotFoundError("Return not found")
    return data

