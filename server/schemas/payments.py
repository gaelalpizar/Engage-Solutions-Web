from pydantic import BaseModel, Field
from typing import Optional, List


class CartItem(BaseModel):
    productId: str
    quantity: int


class PaymentProcessRequest(BaseModel):
    card_number: str = Field(min_length=13, max_length=19)  # Standard card number length
    expiration_month: int = Field(ge=1, le=12)
    expiration_year: int = Field(ge=2024, le=2050)  # Adjust range as needed
    cvc: str = Field(min_length=3, max_length=4)
    currency: str
    amount: float = Field(gt=0)
    cart_items: List[CartItem]


class PaymentProcessResponse(BaseModel):
    success: bool
    message: str
    transaction_id: Optional[str] = None # Para una simulación, podríamos dar un ID simple