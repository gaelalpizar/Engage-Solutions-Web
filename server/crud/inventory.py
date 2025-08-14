from typing import List, Optional
from bson.objectid import ObjectId
from database import db
import logging

# Configurar logging para obtener más detalles en la consola del servidor
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def get_all_inventory() -> List[dict]:
    """Devuelve todos los productos del inventario con manejo de errores."""
    try:
        logger.info("Intentando obtener todos los productos del inventario.")
        items = list(db["inventory"].find())
        logger.info(f"Se encontraron {len(items)} productos.")
        for item in items:
            if "_id" in item:
                item["id"] = str(item["_id"])
                item.pop("_id", None)
        return items
    except Exception as e:
        logger.error(f"Ocurrió un error al obtener el inventario: {e}", exc_info=True)
        # Lanzar la excepción para que FastAPI la maneje y devuelva un error 500 con detalles
        raise

def get_inventory_by_id(item_id: str) -> Optional[dict]:
    """Devuelve un producto por su id."""
    try:
        obj_id = ObjectId(item_id)
    except Exception:
        return None
    item = db["inventory"].find_one({"_id": obj_id})
    if item:
        item["id"] = str(item["_id"])
        item.pop("_id", None)
    return item

def get_inventory_contains(query: str) -> List[dict]:
    """Busca productos cuyo título contenga el texto dado (case-insensitive)."""
    items = list(db["inventory"].find({"title": {"$regex": query, "$options": "i"}}))
    for item in items:
        item["id"] = str(item["_id"])
        item.pop("_id", None)
    return items

def update_product_quantity(product_id: str, quantity_to_decrease: int) -> bool:
    """
    Actualiza la cantidad de un producto en el inventario.
    Resta la cantidad especificada del stock del producto.
    """
    try:
        obj_id = ObjectId(product_id)
    except Exception:
        return False

    # Usamos $inc para decrementar el campo quantity
    result = db["inventory"].update_one(
        {"_id": obj_id, "quantity": {"$gte": quantity_to_decrease}},
        {"$inc": {"quantity": -quantity_to_decrease}}
    )

    # update_one devuelve un objeto con información sobre la operación.
    # matched_count será 1 si encontró un documento que cumplía el criterio.
    # Si matched_count es 0, significa que no encontró el producto o no tenía stock suficiente.
    return result.matched_count > 0