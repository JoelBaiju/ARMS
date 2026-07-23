from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from app.core.exceptions import ARMSException


def register_exception_handlers(app: FastAPI) -> None:
    @app.exception_handler(ARMSException)
    async def arms_exception_handler(request: Request, exc: ARMSException):
        return JSONResponse(
            status_code=exc.status_code,
            content={
                "success": False,
                "code": exc.code,
                "message": exc.message,
                "error": {"code": exc.code, "message": exc.message},
            },
        )
