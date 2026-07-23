import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Numeric, Text, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from app.database.base_class import Base


class ReturnImage(Base):
    __tablename__ = "return_images"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    return_id = Column(UUID(as_uuid=True), ForeignKey("returns.id"), nullable=False)
    storage_path = Column(String(255), nullable=False)
    mime_type = Column(String(64))
    width = Column(String(16))
    height = Column(String(16))
    checksum = Column(String(64))
    is_transient = Column(String(16), nullable=False, default="true")
    captured_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    return_ = relationship("Return")
