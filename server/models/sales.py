# {
#     sale id
#     user id
#     products
#         product id {
#             cantidad
#             precio unitario
#         }
#     sale total
# }

def sale_helper(sale) -> dict:
    return {
        "id": str(sale["_id"]),
        "user_id": str(sale["user_id"]),
        "products": sale["products"],
        "sale_total": sale["sale_total"],
        "sale_date": sale["sale_date"],
        "payment_method": sale["payment_method"]
    }
