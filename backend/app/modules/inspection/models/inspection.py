import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Text, Enum, Numeric, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from app.database.base_class import Base
from app.modules.inspection.models.inspection_media import InspectionMedia


class Inspection(Base):
    __tablename__ = "inspections"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    return_id = Column(UUID(as_uuid=True), ForeignKey("returns.id"), nullable=False, index=True)
    inspector_id = Column(String(64), index=True)
    condition = Column(String(64), index=True)
    damage_summary = Column(Text)
    action_required = Column(String(64), index=True)
    confidence = Column(Numeric(4, 3))
    reviewed_by_human = Column(String(16), nullable=False, default="false")
    reviewed_at = Column(DateTime)
    reviewed_by = Column(String(64))
    review_notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    deleted_at = Column(DateTime, index=True)

    return_ = relationship("Return", back_populates="inspections")
    media = relationship(InspectionMedia, back_populates="inspection", cascade="all, delete-orphan")
