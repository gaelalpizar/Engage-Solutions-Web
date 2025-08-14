// src/components/Cart.js
'use client';
import React from "react";
import { useCart } from "path/to/CartContext";
import styles from './Cart.module.css';

const Cart = () => {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();

  return (
    <div className={styles.cartContainer}>
      <h2>Carrito de Compras</h2>
      {cartItems.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <div className={styles.cartItems}>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.cartItem}>
              <div className={styles.cartItemInfo}>
                <img src={item.image} alt={item.title} className={styles.cartItemImage} />
                <div className={styles.cartItemDetails}>
                  <p className={styles.cartItemTitle}>{item.title}</p>
                  <p className={styles.cartItemSubtitle}>{item.subtitle}</p>
                </div>
              </div>
              <div className={styles.cartItemActions}>
                <p className={styles.cartItemPrice}>CRC ₡{item.price}</p> {/* Muestra el precio */}
                <div className={styles.cartItemQuantity}>
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => increaseQuantity(item.id)}>+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className={styles.removeButton}>
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
