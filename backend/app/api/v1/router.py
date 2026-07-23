from fastapi import APIRouter
from app.modules.authentication.api.auth_router import router as auth_router
from app.modules.returns.api.return_router import router as return_router
from app.modules.inspection.api.inspection_router import router as inspection_router
from app.modules.inspection.api.inspection_upload_router import router as inspection_upload_router
from app.modules.inventory.api.inventory_router import router as inventory_router
from app.modules.warehouse.api.warehouse_router import router as warehouse_router
from app.modules.ai.api.ai_router import router as ai_router
from app.modules.recovery.api.recovery_router import router as recovery_router
from app.modules.reports.api.report_router import router as report_router
from app.modules.notifications.api.notification_router import router as notification_router
from app.modules.audit.api.audit_router import router as audit_router
from app.modules.users.api.user_router import router as user_router
from app.api.v1.health_router import router as health_router

api_router = APIRouter()
api_router.include_router(health_router)
api_router.include_router(auth_router)
api_router.include_router(user_router)
api_router.include_router(return_router)
api_router.include_router(inspection_router)
api_router.include_router(inspection_upload_router)
api_router.include_router(inventory_router)
api_router.include_router(warehouse_router)
api_router.include_router(ai_router)
api_router.include_router(recovery_router)
api_router.include_router(report_router)
api_router.include_router(notification_router)
api_router.include_router(audit_router)
