from fastapi import APIRouter, HTTPException, Depends, status
from schemas.payments import PaymentProcessRequest, PaymentProcessResponse
from crud.payments import process_payment
from crud.inventory import update_product_quantity
from utils.auth import get_current_user # Asegúrate que esta importación sea correcta


router = APIRouter(prefix="/payments", tags=["Payments"])


@router.post("/process", response_model=PaymentProcessResponse)
async def process_payment_route(
    request: PaymentProcessRequest, 
    current_user: dict = Depends(get_current_user) # Requiere autenticación
):
    """
    Endpoint para simular el procesamiento de un pago y actualizar el inventario.
    """
    # 1. Procesar el pago
    response = await process_payment(request)
    
    # 2. Si el pago es exitoso, actualizar el inventario
    if response.success:
        for item in request.cart_items:
            success = update_product_quantity(
                product_id=item.productId,
                quantity_to_decrease=item.quantity
            )
            if not success:
                # Si la actualización de un producto falla (p. ej., no hay stock suficiente),
                # se podría revertir el pago o marcar la orden para revisión manual.
                # Por ahora, lanzaremos un error.
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail=f"No se pudo actualizar el inventario para el producto ID: {item.productId}. Stock insuficiente."
                )

    return response