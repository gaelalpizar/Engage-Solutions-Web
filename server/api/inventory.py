from fastapi import APIRouter, HTTPException
from crud.inventory import get_all_inventory, get_inventory_by_id, get_inventory_contains

router = APIRouter()

@router.get("/inventory")
async def get_all():
    return get_all_inventory()

@router.get("/inventory/{item_id}")
async def get_by_id(item_id: str):
    item = get_inventory_by_id(item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@router.get("/inventory/search/{query}")
async def get_contains(query: str):
    return get_inventory_contains(query)