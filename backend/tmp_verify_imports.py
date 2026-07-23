from app.core.application import create_app
from app.core.cv_manager import cv_manager
from app.modules.inspection.api.inspection_upload_router import router
from app.modules.inspection.services.inspection_media_service import InspectionMediaService
from app.modules.inspection.repositories import inspection_media_repository as repo
from app.modules.inspection.models.inspection_media import InspectionMedia, Detection, OCRText

print('all_modules_import_ok')
print('cv_manager_class=ok')
print('upload_router_path=' + router.prefix)
print('media_service=ok')
print('media_repo=ok')
print('media_models_import_ok')
