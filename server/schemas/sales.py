from typing import Dict
from pydantic import BaseModel, Field, ConfigDict

# ================================================================
# Modelo de producto individual dentro de la venta
# ================================================================
class ProductItemSchema(BaseModel):
    cantidad: int
    precio_unitario: float

# ================================================================
# Modelo de entrada (crear venta)
# ================================================================
class SaleCreate(BaseModel):
    user_id: str
    products: Dict[str, ProductItemSchema]
    sale_date: str
    sale_total: float
    payment_method: str

    model_config = ConfigDict(
        populate_by_name=True
    )

# ================================================================
# Modelo de salida (respuesta al cliente)
# ================================================================
class SaleOut(BaseModel):
    id: str = Field(alias="_id")
    user_id: str
    products: Dict[str, ProductItemSchema]
    sale_total: float
    sale_date: str
    payment_method: str

    model_config = ConfigDict(
        populate_by_name=True
    )
