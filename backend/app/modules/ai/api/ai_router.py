from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.ai.schemas.ai import AIResultCreate, AIResultRead
from app.modules.ai.services import ai_service


router = APIRouter()


@router.post("/ai/results", response_model=AIResultRead, status_code=status.HTTP_201_CREATED)
async def create_ai_result(payload: AIResultCreate, db: AsyncSession = Depends(get_db)):
    svc = ai_service.AIService(db)
    return await svc.create_result(payload)


@router.get("/ai/results/{result_id}", response_model=AIResultRead)
async def get_ai_result(result_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = ai_service.AIService(db)
    result = await svc.get_result(result_id)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"code": "NOT_FOUND", "message": "AI result not found"})
    return result
