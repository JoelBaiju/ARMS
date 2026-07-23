import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Numeric, Text, Enum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from app.database.base_class import Base


class Return(Base):
    __tablename__ = "returns"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    return_reference = Column(String(64), unique=True, nullable=False, index=True)
    customer_id = Column(String(64), nullable=False, index=True)
    order_id = Column(String(64), index=True)
    status = Column(String(32), nullable=False, index=True)
    received_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    disposition = Column(String(64), index=True)
    value_estimate = Column(Numeric(10, 2))
    resolution_notes = Column(Text)
    created_by = Column(String(64))
    updated_by = Column(String(64))
    deleted_at = Column(DateTime, index=True)

    inspections = relationship("Inspection", back_populates="return_")
    images = relationship("ReturnImage", back_populates="return_", lazy="selectin")


ReturnModel = Return

__all__ = ["Return", "ReturnModel"]
