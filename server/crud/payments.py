import datetime
import uuid
from typing import Dict

from schemas.payments import PaymentProcessRequest, PaymentProcessResponse

# Simulacion de BINs validos para Costa Rica (ejemplos, puedes expandir esta lista)
# Basado en https://bincheck.org/costa-rica 
VALID_CR_BINS = {
    "400000",  # VISA
    "412345",  # VISA
    "510000",  # MASTERCARD
    "540000",  # MASTERCARD
    "340000",  # AMEX
    "370000",  # AMEX
    "411111",  # VISA
}

def _is_valid_luhn(card_number: str) -> bool:
    """Valida un número de tarjeta utilizando el algoritmo de Luhn."""
    digits = [int(d) for d in card_number if d.isdigit()]
    if not digits:
        return False

    total = 0
    reversed_digits = digits[::-1]  # Invertir para contar desde el último dígito

    for i, digit in enumerate(reversed_digits):
        if i % 2 == 1:  # cada segundo dígito desde la derecha
            digit *= 2
            if digit > 9:
                digit -= 9
        total += digit

    return total % 10 == 0

def _get_card_type(card_number: str) -> str:
    """Determina el tipo de tarjeta basado en el número (simplificado para CVC)."""
    if card_number.startswith(('4')):
        return "VISA"
    elif card_number.startswith(('5')):
        return "MASTERCARD"
    elif card_number.startswith(('34', '37')):
        return "AMEX"
    return "UNKNOWN"


def _is_valid_bin(card_number: str) -> bool:
    """Valida el BIN de la tarjeta contra la lista de BINs de Costa Rica."""
    bin_prefix = card_number[:6]
    return bin_prefix in VALID_CR_BINS


def _is_valid_expiration(month: int, year: int) -> bool:
    """
    Valida que la fecha de expiración sea válida y al menos un mes posterior a la fecha actual.
    """
    now = datetime.datetime.now()
    
    # Construir la fecha de expiración para el último día del mes
    # Esto asegura que el mes completo sea considerado válido hasta su final.
    try:
        # Usamos 1 para el día y luego obtenemos el último día del mes
        expiration_date = datetime.datetime(year, month, 1) + datetime.timedelta(days=31)
        expiration_date = expiration_date.replace(day=1) - datetime.timedelta(days=1)
    except ValueError: # Capturar error si el mes/año no son válidos (aunque Pydantic ya los valida)
        return False

    # Para ser válido, la tarjeta debe expirar al menos en el mes siguiente al actual
    # Si estamos en junio 2025, debe expirar en julio 2025 o después.
    # Convertimos la fecha actual al primer día del mes siguiente para la comparación.
    current_month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    next_month_start = (current_month_start + datetime.timedelta(days=32)).replace(day=1)

    return expiration_date >= next_month_start


def _is_valid_cvc(cvc: str, card_type: str) -> bool:
    """Valida la longitud del CVC según el tipo de tarjeta."""
    if card_type == "VISA" or card_type == "MASTERCARD":
        return len(cvc) == 3 and cvc.isdigit()
    elif card_type == "AMEX":
        return len(cvc) == 4 and cvc.isdigit()
    return False # Tipo de tarjeta desconocido o no aplicable


async def process_payment(payment_request: PaymentProcessRequest) -> PaymentProcessResponse:
    """
    Simula el procesamiento de un pago con tarjeta, aplicando varias validaciones.
    """
    card_number = payment_request.card_number.replace(" ", "").replace("-", "") # Limpiar espacios/guiones
    cvc = payment_request.cvc

    # 1. Validación de BIN 
    if not _is_valid_bin(card_number):
        return PaymentProcessResponse(success=False, message="BIN de tarjeta no válido para Costa Rica.")

    # 2. Validación de número de tarjeta (Algoritmo de Luhn) [cite: 30]
    if not _is_valid_luhn(card_number):
        return PaymentProcessResponse(success=False, message="Número de tarjeta inválido (Luhn check fallido).")

    # Determinar el tipo de tarjeta para validaciones posteriores
    card_type = _get_card_type(card_number)
    if card_type == "UNKNOWN":
        return PaymentProcessResponse(success=False, message="Tipo de tarjeta no reconocido.")

    # 3. Validación de fecha de expiración 
    if not _is_valid_expiration(payment_request.expiration_month, payment_request.expiration_year):
        return PaymentProcessResponse(success=False, message="Fecha de expiración inválida o vencida.")

    # 4. Validación de CVC 
    if not _is_valid_cvc(cvc, card_type):
        return PaymentProcessResponse(success=False, message=f"CVC inválido para tarjeta {card_type}.")

    # Si todas las validaciones pasan, el pago se aprueba (simulado) 
    transaction_id = str(uuid.uuid4()) # Generar un ID de transacción simulado
    return PaymentProcessResponse(
        success=True,
        message="Pago aprobado exitosamente.",
        transaction_id=transaction_id
    )