from .users import router as user_router
from .sales import router as sales_router
from .login import router as login_router
from .payments import router as payments_router
from .inventory import router as inventory_router

__all__ = ["user_router", "sales_router", "login_router", "payments_router", "inventory_router"] 