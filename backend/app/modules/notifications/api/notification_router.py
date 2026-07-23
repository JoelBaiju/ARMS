from __future__ import annotations

from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.modules.notifications.schemas.notification import NotificationCreate, NotificationRead
from app.modules.notifications.services import notification_service


router = APIRouter()


@router.post("/notifications", response_model=NotificationRead, status_code=status.HTTP_201_CREATED)
async def create_notification(payload: NotificationCreate, db: AsyncSession = Depends(get_db)):
    svc = notification_service.NotificationService(db)
    return await svc.create_notification(payload)


@router.get("/notifications/{notification_id}", response_model=NotificationRead)
async def get_notification(notification_id: UUID, db: AsyncSession = Depends(get_db)):
    svc = notification_service.NotificationService(db)
    result = await svc.get_notification(notification_id)
    if not result:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail={"code": "NOT_FOUND", "message": "Notification not found"})
    return result
