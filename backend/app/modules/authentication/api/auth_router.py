from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.core.security import decode_access_token
from app.modules.authentication.schemas.auth import LoginRequest, TokenResponse, AuthMeResponse
from app.modules.authentication.repositories.auth_repository import AuthRepository
from app.modules.authentication.services.auth_service import authenticate_user, build_token

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=TokenResponse)
async def login(payload: LoginRequest, db: AsyncSession = Depends(get_db)):
    repo = AuthRepository(db)
    user = await authenticate_user(repo, payload.email, payload.password)
    token_data = build_token(user.id)
    return token_data


@router.get("/me", response_model=AuthMeResponse)
async def me(authorization: str, db: AsyncSession = Depends(get_db)):
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing token")
    token = authorization.replace("Bearer ", "")
    claims = decode_access_token(token)
    if not claims:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    user_id = claims.get("sub")
    repo = AuthRepository(db)
    user = await repo.get_active_user_by_id(user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return AuthMeResponse(
        id=user.id,
        email=user.email,
        first_name=user.first_name,
        last_name=user.last_name,
        status=user.status,
        roles=[],
    )
