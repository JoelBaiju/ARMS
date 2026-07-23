from __future__ import annotations

from uuid import UUID
from sqlalchemy import select, delete
from app.modules.inspection.models.inspection_media import InspectionMedia, Detection, OCRText
from app.modules.inspection.models.inspection import Inspection


async def list_media_by_inspection(db, inspection_id: UUID):
    stmt = select(InspectionMedia).where(
        InspectionMedia.inspection_id == inspection_id,
        InspectionMedia.deleted_at.is_(None),
    )
    result = await db.execute(stmt)
    return result.scalars().all()


async def get_media(db, media_id: UUID):
    stmt = select(InspectionMedia).where(
        InspectionMedia.id == media_id,
        InspectionMedia.deleted_at.is_(None),
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def create_media(db, payload: dict) -> InspectionMedia:
    media = InspectionMedia(**payload)
    db.add(media)
    await db.flush()
    await db.refresh(media)
    return media


async def create_detection(db, payload: dict) -> Detection:
    detection = Detection(**payload)
    db.add(detection)
    await db.flush()
    await db.refresh(detection)
    return detection


async def create_ocr_text(db, payload: dict) -> OCRText:
    ocr = OCRText(**payload)
    db.add(ocr)
    await db.flush()
    await db.refresh(ocr)
    return ocr


async def get_inspection(db, inspection_id: UUID):
    stmt = select(Inspection).where(
        Inspection.id == inspection_id,
        Inspection.deleted_at.is_(None),
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def get_inspection_by_return(db, return_id: UUID):
    stmt = select(Inspection).where(
        Inspection.return_id == return_id,
        Inspection.deleted_at.is_(None),
    )
    result = await db.execute(stmt)
    return result.scalar_one_or_none()


async def delete_media(db, media_id: UUID):
    stmt = delete(InspectionMedia).where(InspectionMedia.id == media_id)
    await db.execute(stmt)
    await db.commit()
