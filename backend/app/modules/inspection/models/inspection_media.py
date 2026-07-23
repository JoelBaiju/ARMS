import uuid
import hashlib
from datetime import datetime
from pathlib import Path
from sqlalchemy import Column, String, DateTime, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from app.database.base_class import Base
from sqlalchemy.orm import relationship


class InspectionMedia(Base):
    __tablename__ = "inspection_media"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    inspection_id = Column(UUID(as_uuid=True), ForeignKey("inspections.id"), nullable=False, index=True)
    storage_path = Column(String(512), nullable=False)
    mime_type = Column(String(64), nullable=False)
    width = Column(String(16))
    height = Column(String(16))
    checksum = Column(String(64))
    captured_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    deleted_at = Column(DateTime, index=True)

    inspection = relationship("Inspection", back_populates="media")
    detections = relationship("Detection", back_populates="media", cascade="all, delete-orphan")
    ocr_texts = relationship("OCRText", back_populates="media", cascade="all, delete-orphan")


class Detection(Base):
    __tablename__ = "detections"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    media_id = Column(UUID(as_uuid=True), ForeignKey("inspection_media.id"), nullable=False, index=True)
    label = Column(String(64), nullable=False, index=True)
    confidence = Column(String(16), nullable=False)
    bbox_x1 = Column(String(16), nullable=False)
    bbox_y1 = Column(String(16), nullable=False)
    bbox_x2 = Column(String(16), nullable=False)
    bbox_y2 = Column(String(16), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    deleted_at = Column(DateTime, index=True)

    media = relationship("InspectionMedia", back_populates="detections")


class OCRText(Base):
    __tablename__ = "ocr_texts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    media_id = Column(UUID(as_uuid=True), ForeignKey("inspection_media.id"), nullable=False, index=True)
    text = Column(Text, nullable=False)
    confidence = Column(String(16), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    deleted_at = Column(DateTime, index=True)

    media = relationship("InspectionMedia", back_populates="ocr_texts")
