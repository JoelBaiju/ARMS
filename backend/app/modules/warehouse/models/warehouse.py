import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, ForeignKey, Numeric
from sqlalchemy.dialects.postgresql import UUID
from app.database.base_class import Base


class WarehouseItem(Base):
    __tablename__ = "warehouse_items"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    location_code = Column(String(64), nullable=False, index=True)
    quantity = Column(Numeric(12, 3), nullable=False, default=0)
    return_id = Column(UUID(as_uuid=True), ForeignKey("returns.id"), nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    deleted_at = Column(DateTime, index=True)
