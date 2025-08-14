#   {
#     "id": 1,
#     "firstName": "Juan",
#     "lastName": "Mora",
#     "dateOfBirth": "2000-01-01",
#     "email": "admin@admin.com",
#     "password": "$2b$10$i99bwTGBteJNhbqSJkHISu/nUR7n49NIR3shOxpZAnabtgggYn8P2",
#     "promoAccepted": false,
#     "registeredAt": "2025-05-25T02:15:18.655Z"
#   }
def user_helper(user) -> dict:
    return {
        "id": str(user["_id"]),
        "name": user["name"],
        "lastnames": user["lastnames"],
        "email": user["email"],
        "location": user.get("location"),
        "bio": user.get("bio"),
        "profile_picture": user.get("profile_picture"),
    }
