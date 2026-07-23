import uuid
from datetime import datetime
from sqlalchemy import Column, String, DateTime, Numeric, Enum, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from app.database.base_class import Base


class Report(Base):
    __tablename__ = "reports"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    report_type = Column(String(32), nullable=False, index=True)
    url = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    created_by = Column(String(64))
    deleted_at = Column(DateTime, index=True)
