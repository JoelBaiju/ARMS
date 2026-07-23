from celery import Celery
from app.core.config import settings

celery_app = Celery(
    "arms",
    broker=settings.celery_broker_url,
    backend=settings.celery_result_backend,
)

celery_app.conf.update(
    task_track_started=True,
    task_serializer="json",
    result_serializer="json",
    accept_content=["json"],
    timezone="UTC",
    enable_utc=True,
)


@celery_app.task(name="arms.wms_writeback")
def wms_writeback(return_id: str):
    return {"return_id": return_id, "status": "queued"}


@celery_app.task(name="arms.erp_writeback")
def erp_writeback(recovery_plan_id: str):
    return {"recovery_plan_id": recovery_plan_id, "status": "queued"}
