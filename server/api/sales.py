# @Pupo
# post de compra como tal, flag de pagado o no
# get de compras por usuario

from fastapi import APIRouter, HTTPException, Depends, status, Response
from database import db
from models.sales import sale_helper
from schemas.sales import SaleCreate, SaleOut
from bson import ObjectId
from typing import List
from utils.auth import get_current_user


router = APIRouter(prefix="/sales")


@router.post("/", response_model=SaleOut, status_code=status.HTTP_201_CREATED)
def create_sale_route(sale: SaleCreate, current_user: dict = Depends(get_current_user)):
    # Calcular el sale_total
    calculated_total = 0.0
    for product_id, item_details in sale.products.items():
        if not isinstance(item_details.cantidad, (int, float)) or not isinstance(item_details.precio_unitario, (int, float)):
            raise HTTPException(
                status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
                detail="Cantidad y precio unitario deben ser números."
            )
        calculated_total += item_details.cantidad * item_details.precio_unitario

    sale_data = sale.dict(exclude={"user_id"})  # Excluir user_id del cliente
    sale_data["sale_total"] = calculated_total
    sale_data["user_id"] = current_user["_id"]  # Esto ya es un ObjectId

    try:
        new_sale = db["sales"].insert_one(sale_data)  # <- SIN await
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Error al insertar la venta: {e}")

    created_sale = db["sales"].find_one({"_id": new_sale.inserted_id})  # <- SIN await
    if created_sale:
        return sale_helper(created_sale)

    raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Venta no creada correctamente.")


@router.get("/", response_model=List[SaleOut])
def get_user_sales(current_user: dict = Depends(get_current_user)):
    user_obj_id = current_user["_id"]
    sales = []
    try:
        cursor = db["sales"].find({"user_id": user_obj_id})
        for sale in cursor:
            sale_data = sale_helper(sale)
            # Cross-reference inventory for product titles
            products_with_titles = {}
            for product_id, info in sale_data["products"].items():
                product = db["inventory"].find_one({"_id": ObjectId(product_id)})
                title = product["title"] if product and "title" in product else product_id
                products_with_titles[title] = {
                    **info,
                }
            sale_data["products"] = products_with_titles
            sales.append(sale_data)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

    return sales

@router.options("/")
async def options_sales_preflight():
    return Response(status_code=204)
