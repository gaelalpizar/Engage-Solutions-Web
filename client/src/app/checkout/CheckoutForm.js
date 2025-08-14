'use client';

import React, { useState } from 'react';
// Simple popup modal component
function Popup({ message, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full text-center">
        <p className="mb-4 text-lg">{message}</p>
        <button
          className="bg-accent-green text-white px-4 py-2 rounded hover:bg-green-700"
          onClick={onClose}
        >
          OK
        </button>
      </div>
    </div>
  );
}
import { useCart } from '../shoppingCart/CartContext';
import styles from './CheckoutForm.module.css';
import { useRouter } from 'next/navigation';
import { useAuth } from 'src/providers/AuthProvider'; // Import useAuth

const API_BASE_URL = 'https://localhost:8000';

const CheckoutForm = () => {
  const { cartItems, increaseQuantity, decreaseQuantity, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('tarjeta'); // Default to tarjeta for simplicity
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardOwner: '',
    cvv: '',
    expiryDate: '', // MM/AA
  });
  const [transferReceipt, setTransferReceipt] = useState(null);
  const [errors, setErrors] = useState({});
  const [showValidationMessage, setShowValidationMessage] = useState(false);
  const [popup, setPopup] = useState({ open: false, message: '' });
  const router = useRouter();
  const { user, token } = useAuth();

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity > 0) {
      const diff = newQuantity - (cartItems.find(item => item.id === productId)?.quantity || 0);
      if (diff > 0) {
        for (let i = 0; i < diff; i++) {
          increaseQuantity(productId);
        }
      } else if (diff < 0) {
        for (let i = 0; i < Math.abs(diff); i++) {
          decreaseQuantity(productId);
        }
      }
    }
  };

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
    setCardDetails({
      cardNumber: '',
      cardOwner: '',
      cvv: '',
      expiryDate: '',
    });
    setTransferReceipt(null);
    setErrors({});
    setShowValidationMessage(false);
  };

  const handleCardInputChange = (event) => {
    const { name, value } = event.target;
    setCardDetails(prevDetails => ({
      ...prevDetails,
      [name]: value,
    }));
  };

  const handleReceiptUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'image/png') {
      setTransferReceipt(file);
      setErrors(prevErrors => ({ ...prevErrors, transferReceipt: undefined }));
    } else {
      setPopup({ open: true, message: 'Por favor, sube un archivo PNG.' });
      event.target.value = null;
      setErrors(prevErrors => ({ ...prevErrors, transferReceipt: 'Por favor, sube un archivo PNG.' }));
    }
  };

  // Función para validar un número de tarjeta usando el algoritmo de Luhn
  function isValidCardNumber(number) {
    // Eliminar espacios y guiones
    number = number.replace(/\s/g, '').replace(/-/g, '');

    // Validar formato: solo dígitos y longitud entre 13 y 19
    const regex = /^[0-9]{13,19}$/;
    if (!regex.test(number)) {
      return false;
    }

    let sum = 0;
    const len = number.length;

    // Recorremos el número desde el último dígito (derecha a izquierda)
    for (let i = len - 1; i >= 0; i--) {
      let digit = parseInt(number.charAt(i), 10);
      // Determinar si este dígito se debe duplicar
      // Se duplica si está en una posición par desde el final (es decir, (len - 1 - i) % 2 === 1)
      let posFromRight = len - 1 - i;

      if (posFromRight % 2 === 1) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
    }

    const isValid = (sum % 10 === 0);

    return isValid;
  }



  const handleSubmit = async (event) => {
    event.preventDefault();
    let currentValidationErrors = {};

    if (paymentMethod === 'tarjeta') {
      const cardNumberTrimmed = cardDetails.cardNumber.trim();
      const cardOwnerTrimmed = cardDetails.cardOwner.trim();
      const cvvTrimmed = cardDetails.cvv.trim();
      const expiryDateTrimmed = cardDetails.expiryDate.trim();

      if (!cardNumberTrimmed) currentValidationErrors.cardNumber = 'El número de tarjeta es requerido';
      else if (!/^\d{13,19}$/.test(cardNumberTrimmed)) currentValidationErrors.cardNumber = 'Debe tener entre 13 y 19 dígitos';
      else {
        // Ejecutar isValidCardNumber SOLO si pasó las validaciones básicas de formato y longitud
        const isLuhnValid = isValidCardNumber(cardNumberTrimmed);
        if (!isLuhnValid) {
          currentValidationErrors.cardNumber = 'El número de tarjeta no es válido (Luhn check)';
        }
      }

      if (!cardOwnerTrimmed) currentValidationErrors.cardOwner = 'El propietario de la tarjeta es requerido';
      else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{2,50}$/.test(cardOwnerTrimmed)) currentValidationErrors.cardOwner = 'Nombre inválido';

      if (!cvvTrimmed) currentValidationErrors.cvv = 'El CVV es requerido';
      else if (!/^\d{3,4}$/.test(cvvTrimmed)) currentValidationErrors.cvv = 'El CVV debe tener 3 o 4 dígitos';

      if (!expiryDateTrimmed) currentValidationErrors.expiryDate = 'La fecha de expiración es requerida';
      else if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiryDateTrimmed)) currentValidationErrors.expiryDate = 'Formato debe ser MM/AA';
      else {
        const [mes, anio] = expiryDateTrimmed.split('/');
        const currentYear = new Date().getFullYear();
        const fullYear = 2000 + parseInt(anio, 10);
        const currentMonth = new Date().getMonth() + 1;

        if (fullYear < currentYear) {
          currentValidationErrors.expiryDate = 'Año de expiración inválido';
        } else if (fullYear === currentYear && parseInt(mes, 10) < currentMonth) {
          currentValidationErrors.expiryDate = 'Mes de expiración inválido';
        }
      }
    } else {
      if (!paymentMethod) {
        currentValidationErrors.paymentMethod = 'Por favor, selecciona un método de pago';
      }
    }

    setErrors(currentValidationErrors);

    if (Object.keys(currentValidationErrors).length === 0) {
      setShowValidationMessage(false);

      if (paymentMethod === 'tarjeta') {
        const [expiration_month, expiration_year_short] = cardDetails.expiryDate.split('/');
        const expiration_year = 2000 + parseInt(expiration_year_short, 10);

        const cartItemsForBackend = cartItems.map(item => ({
          productId: item.id,
          quantity: item.quantity
        }));

        const paymentRequestBody = {
          card_number: cardDetails.cardNumber.trim().replace(/\s/g, '').replace(/-/g, ''),
          expiration_month: parseInt(expiration_month, 10),
          expiration_year: expiration_year,
          cvc: cardDetails.cvv.trim(),
          currency: "CRC",
          amount: totalPrice,
          cart_items: cartItemsForBackend,
        };

        try {
          const paymentResponse = await fetch(`${API_BASE_URL}/payments/process`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(paymentRequestBody),
          });

          const paymentResult = await paymentResponse.json();

          if (!paymentResponse.ok) {
            setPopup({ open: true, message: `Error en el pago: ${paymentResult.detail || paymentResult.message || 'Error desconocido.'}` });
            return;
          }

          if (!paymentResult.success) {
            setPopup({ open: true, message: `Pago Rechazado: ${paymentResult.message}` });
            return;
          }

          setPopup({ open: true, message: 'Pago aprobado. Registrando orden...' });
          await registerSale();

        } catch (error) {
          console.error('Error al procesar el pago:', error);
          setPopup({ open: true, message: 'Ocurrió un error al intentar procesar el pago. Por favor, inténtalo de nuevo.' });
        }
      } else {
        setPopup({ open: true, message: 'Método de pago no tarjeta seleccionado. Registrando orden...' });
        await registerSale();
      }

    } else {
      setShowValidationMessage(true);
    }
  };

  const registerSale = async () => {
    const productsForSale = {};
    cartItems.forEach(item => {
      productsForSale[item.id] = {
        cantidad: item.quantity,
        precio_unitario: item.price,
      };
    });

    const saleRequestBody = {
      user_id: user.id,
      products: productsForSale,
      sale_date: new Date().toISOString(),
      sale_total: totalPrice,
      payment_method: paymentMethod,
    };

    try {
      const salesResponse = await fetch(`${API_BASE_URL}/sales/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(saleRequestBody),
      });

      if (!salesResponse.ok) {
        const errorData = await salesResponse.json();
        console.error('Error al registrar la venta:', errorData.detail || errorData.message);
        setPopup({ open: true, message: `Error al registrar la orden: ${errorData.detail || errorData.message || 'Error desconocido.'}` });
        return;
      }

      console.log('Venta registrada exitosamente!');
      setPopup({ open: true, message: '¡Orden completada!' });
      clearCart();

      try {
        const clearCartResponse = await fetch(`${API_BASE_URL}/cart/clear`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ userEmail: user?.email }),
        });

        if (!clearCartResponse.ok) {
          console.error('Failed to clear cart in the backend:', clearCartResponse.status);
        } else {
          console.log('Cart cleared in the backend successfully!');
        }
      } catch (error) {
        console.error('Error clearing cart in the backend:', error);
      }

      router.push('/products');
    } catch (error) {
      console.error('Error al registrar la venta:', error);
      setPopup({ open: true, message: 'Ocurrió un error al intentar registrar la orden. Por favor, inténtalo de nuevo.' });
    }
  };


  return (
    <div className={styles.checkoutContainer}>
      {popup.open && (
        <Popup
          message={popup.message}
          onClose={() => setPopup({ open: false, message: '' })}
        />
      )}
      <h1 className={styles.checkoutTitle}>Confirmación de Orden</h1>
      <form onSubmit={handleSubmit}>
        <div className={styles.cartItemsList}>
          <h2>Productos en tu carrito</h2>
          {cartItems.map(item => (
            <div key={item.id} className={styles.cartItem}>
              <img src={item.image} alt={item.title} className={styles.itemImage} />
              <div className={styles.itemDetails}>
                <p className={styles.itemName}>{item.title}</p>
                <div className={styles.quantityControl}>
                  <button type="button" onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>-</button>
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                    className={styles.quantityInput}
                  />
                  <button type="button" onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                </div>
                <p className={styles.itemPrice}>₡{item.price * item.quantity}</p>
              </div>
            </div>
          ))}
          <div className={styles.totalPrice}>
            <strong>Total: ₡{totalPrice}</strong>
          </div>
        </div>

        <div className={styles.deliveryForm}>
          <h2>Dirección de Entrega</h2>
          <div className={styles.formGrid}>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="nombre">Nombre:</label>
                <input type="text" id="nombre" name="nombre" />
                {errors.nombre && <p className={styles.error}>{errors.nombre}</p>}
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="apellidos">Apellidos:</label>
                <input type="text" id="apellidos" name="apellidos" />
                {errors.apellidos && <p className={styles.error}>{errors.apellidos}</p>}
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="direccion">Dirección:</label>
              <input type="text" id="direccion" name="direccion" />
              {errors.direccion && <p className={styles.error}>{errors.direccion}</p>}
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="senalesExtra">Señales Extra (opcional):</label>
              <input type="text" id="senalesExtra" name="senalesExtra" />
            </div>
            <div className={styles.formRow}>
              <div className={styles.formGroup}>
                <label htmlFor="ciudad">Ciudad:</label>
                <input type="text" id="ciudad" name="ciudad" />
                {errors.ciudad && <p className={styles.error}>{errors.ciudad}</p>}
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="provincia">Provincia:</label>
                <input type="text" id="provincia" name="provincia" />
                {errors.provincia && <p className={styles.error}>{errors.provincia}</p>}
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="codigoPostal">Código Postal:</label>
                <input type="text" id="codigoPostal" name="codigoPostal" />
                {errors.codigoPostal && <p className={styles.error}>{errors.codigoPostal}</p>}
              </div>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="correoElectronico">Correo Electrónico:</label>
              <input type="email" id="correoElectronico" name="correoElectronico" />
              {errors.correoElectronico && <p className={styles.error}>{errors.correoElectronico}</p>}
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="confirmarCorreoElectronico">Confirmar Correo Electrónico:</label>
              <input type="email" id="confirmarCorreoElectronico" name="confirmarCorreoElectronico" />
              {errors.confirmarCorreoElectronico && <p className={styles.error}>{errors.confirmarCorreoElectronico}</p>}
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="numeroTelefono">Número de Teléfono:</label>
              <input type="tel" id="numeroTelefono" name="numeroTelefono" />
              {errors.numeroTelefono && <p className={styles.error}>{errors.numeroTelefono}</p>}
            </div>
          </div>
        </div>

        <div className={styles.paymentMethods}>
          <h2>Método de Pago</h2>
          <div className={styles.paymentOptions}>
            <label className={styles.paymentOptionLabel}>
              <input
                type="radio"
                value="tarjeta"
                checked={paymentMethod === 'tarjeta'}
                onChange={handlePaymentMethodChange}
              />
              Tarjeta de crédito/débito
              <div className={styles.paymentLogos}>
                <span className={styles.mastercardLogo}></span>
                <span className={styles.visaLogo}></span>
              </div>
            </label>
            <label className={styles.paymentOptionLabel}>
              <input
                type="radio"
                value="paypal"
                checked={paymentMethod === 'paypal'}
                onChange={handlePaymentMethodChange}
                disabled
              />
              PayPal / PayPal Credit (No implementado)
              <div className={styles.paymentLogos}>
                <span className={styles.paypalLogo}></span>
              </div>
            </label>
            <label className={styles.paymentOptionLabel}>
              <input
                type="radio"
                value="sinpe"
                checked={paymentMethod === 'sinpe'}
                onChange={handlePaymentMethodChange}
                disabled
              />
              Sinpe Móvil (No implementado)
              <div className={styles.paymentLogos}>
                <span className={styles.sinpeLogo}></span>
              </div>
            </label>
            {errors.paymentMethod && <p className={styles.error}>{errors.paymentMethod}</p>}
          </div>

          {paymentMethod === 'tarjeta' && (
            <div className={styles.paymentDetails}>
              <h3>Detalles de la Tarjeta</h3>
              <div className={styles.formGroup}>
                <label htmlFor="cardNumber">Número de Tarjeta:</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={cardDetails.cardNumber}
                  onChange={handleCardInputChange}
                  maxLength="19"
                />
                {errors.cardNumber && <p className={styles.error}>{errors.cardNumber}</p>}
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="cardOwner">Propietario de la Tarjeta:</label>
                  <input
                    type="text"
                    id="cardOwner"
                    name="cardOwner"
                    value={cardDetails.cardOwner}
                    onChange={handleCardInputChange}
                  />
                  {errors.cardOwner && <p className={styles.error}>{errors.cardOwner}</p>}
                </div>
                <div className={styles.formGroup}>
                  <label htmlFor="expiryDate">Fecha de Expiración:</label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    placeholder="MM/AA"
                    value={cardDetails.expiryDate}
                    onChange={handleCardInputChange}
                    maxLength="5"
                  />
                  {errors.expiryDate && <p className={styles.error}>{errors.expiryDate}</p>}
                </div>
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="cvv">CVV:</label>
                <input
                  type="text"
                  id="cvv"
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={handleCardInputChange}
                  maxLength="4"
                />
                {errors.cvv && <p className={styles.error}>{errors.cvv}</p>}
              </div>
            </div>
          )}

          {(paymentMethod === 'paypal' || paymentMethod === 'sinpe') && (
            <div className={styles.paymentDetails}>
              <h3>Comprobante de Pago</h3>
              <div className={styles.formGroup}>
                <label htmlFor="transferReceipt">Subir imagen PNG:</label>
                <input
                  type="file"
                  id="transferReceipt"
                  accept=".png"
                  onChange={handleReceiptUpload}
                  disabled
                />
                {errors.transferReceipt && <p className={styles.error}>{errors.transferReceipt}</p>}
                {transferReceipt && <p>Archivo seleccionado: {transferReceipt.name}</p>}
              </div>
            </div>
          )}
        </div>
        {showValidationMessage && Object.keys(errors).length > 0 && (
          <p className={styles.error}>Por favor, revisa los campos marcados para completar el pago.</p>
        )}
        <div className="flex justify-center mt-6">
          <button
            type="submit"
            className={` bg-accent-green text-white text-xl md:text-2xl font-bold py-2 px-4 rounded mt-4 justify-center w-1/2 h-12 flex items-center justify-center`}
            disabled={!token}
          >
            {token ? "Confirmar Orden" : "Iniciar Sesión para Confirmar"}
          </button>
          {!token && <p className={styles.error}>Necesitas iniciar sesión para confirmar tu orden.</p>}
        </div>

      </form>
    </div>
  );
};

export default CheckoutForm;