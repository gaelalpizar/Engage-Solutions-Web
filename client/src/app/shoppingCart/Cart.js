'use client';

import React from "react";
import { useCart } from "./CartContext";
import styles from './ShoppingCart.module.css';
import Link from 'next/link';
import { useAuth } from 'src/providers/AuthProvider'; // Import useAuth
import Image from 'next/image'; // Import the Image component

export default function Cart() {
  const { cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = useCart();
  const { user } = useAuth(); // Use the auth context
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div>
      <div className="py-8 px-4 md:px-8">
        <div className={`${styles.cartWrapper} max-w-screen-md mx-auto justify-center`}>
          <h1 className={`${styles.cartTitle} text-2xl font-bold text-center md:text-3xl`}>
            Carrito de Compras
          </h1>
          {cartItems.length === 0 ? (
            <p className="text-center mt-4">Tu carrito está vacío.</p>
          ) : (
            <div className={`${styles.cartItemsContainer} mt-6`}>
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className={`${styles.cartItemCard} flex flex-col md:flex-row items-center justify-between p-4 mb-4 border rounded-lg`}
                >
                  {/* Replace the <img> tag with the <Image> component */}
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={128} // Adjust as needed
                    height={128} // Adjust as needed
                    className={`${styles.cartItemImage} w-32 h-32 object-cover mb-4 md:mb-0 rounded-lg`}
                  />

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold">{item.title}</h2>
                    {/* Add the subtitle here */}
                    <p className="text-sm text-gray-600">{item.subtitle}</p>
                    <p className="text-sm text-gray-600">CRC ₡{item.price || 'N/A'}</p>
                    <div className="flex items-center mt-2">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-l"
                      >
                        -
                      </button>
                      <span className="mx-2">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-r"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className={`${styles.removeButton} mt-4 md:mt-0 bg-red-500 text-white p-2 rounded`}
                  >
                    Eliminar
                  </button>
                </div>
              ))}
            </div>
          )}
          <div className={`${styles.subtotalContainer} mt-4`}>
            <h2 className="text-lg md:text-xl font-semibold">
              Subtotal: CRC ₡{totalPrice}
            </h2>
          </div>

          {/* Botón de Checkout */}
          <div className="flex justify-center mt-6">
            {user ? ( // Check if the user is logged in
              <Link href="/checkout" className={` bg-accent-green text-white text-xl md:text-2xl font-bold py-2 px-4 rounded mt-4 justify-center w-1/2 h-12 flex items-center justify-center`}>
                Proceder con el pago
              </Link>
            ) : (
              <>
                <p className="text-center mt-4 text-red-500">
                  Debes iniciar sesión para poder realizar el pago.
                </p>
                <button
                  className={`${styles.checkoutButton} bg-gray-400 text-white py-2 px-4 rounded mt-4 cursor-not-allowed`}
                  disabled
                >
                  Proceder con el pago
                </button>
              </>
            )}
          </div>


          {/* Carrito vacío */}
        </div>
      </div>
    </div>
  );
}