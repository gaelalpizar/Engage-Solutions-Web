from pydantic import BaseModel, Field
from typing import List, Optional

class InventoryItem(BaseModel):
    id: Optional[str] = None
    title: str
    subtitle: Optional[str] = None
    description: Optional[str] = None
    images: List[str] = []
    descriptions: List[str] = []
    price: float
    quantity: int