# @Nia
# get by email
# post de crear
# @ Barbo
# put con el campo que se quiera cambiar


from fastapi import APIRouter, HTTPException, Depends, Body
from pydantic import BaseModel
from bson.binary import Binary
from fastapi.responses import StreamingResponse
import io
from schemas import UserCreate
from crud import create_user
from utils.auth import get_current_user
from database import db
import base64

router = APIRouter()

class UserUpdate(BaseModel):
    firstName: str | None = None
    lastName: str | None = None
    location: str | None = None
    profileImg: str | None = None
    aboutMe: str | None = None

# Crear usuario
@router.post("/users")
async def create_user_route(user: UserCreate):
    return await create_user(user)

# Obtener usuario por email (GET)
@router.get("/users/{email}")
def get_user_by_id(email: str, current_user: dict = Depends(get_current_user)):
    if str(current_user["email"]) != email:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    user = db["users"].find_one({"email": email})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.pop("_id", None)
    user.pop("password", None)
    return user

# Actualizar datos del usuario (PUT)
@router.put("/users/{email}")
async def update_user(
    email: str,
    user_update: UserUpdate,
    current_user: dict = Depends(get_current_user)
):
    if current_user["email"] != email:
        raise HTTPException(status_code=403, detail="Not authorized")

    update_data = {k: v for k, v in user_update.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    result = db["users"].update_one({"email": email}, {"$set": update_data})
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="User not found")

    return {"message": "User updated successfully"}