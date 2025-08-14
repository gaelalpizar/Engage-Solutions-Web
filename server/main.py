from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from api import user_router, sales_router, login_router, payments_router, inventory_router # Importar payments_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://localhost:3000"],  # or ["*"] for testing
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(user_router)
app.include_router(login_router)
app.include_router(sales_router)
app.include_router(payments_router) # Incluir el nuevo router de pagos
app.include_router(inventory_router)