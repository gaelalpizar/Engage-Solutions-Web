from fastapi import HTTPException
from database import db
from schemas.users import UserCreate
from utils.security import hash_password
users_collection = db["users"]

async def create_user(user: UserCreate):
    # Check if user already exists
    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    try:
        hashed_password = hash_password(user.password)
        user_dict = user.dict()
        user_dict["password"] = hashed_password
        users_collection.insert_one(user_dict)
        return "User inserted succesfully"
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"An error ocurred while creating the user: {str(e)}")


