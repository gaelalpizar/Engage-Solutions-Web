'use client';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from 'src/providers/AuthProvider';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCartItems([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(`/api/cart/get?userEmail=${user.email}`);
      if (!response.ok) {
        throw new Error(`Failed to fetch cart: ${response.status}`);
      }
      const data = await response.json();
      if (!data.cart || !Array.isArray(data.cart)) {
        setCartItems([]);
        return;
      }

      const cartWithDetails = await Promise.all(
        data.cart.map(async (item) => {
          try {
            const productResponse = await fetch(`/api/products/${item.productId}`);
            if (!productResponse.ok) {
              console.error(`Failed to fetch product details for ID ${item.productId}`);
              return null;
            }
            const product = await productResponse.json();
            return {
              ...product,
              quantity: item.quantity,
              image: product.images && product.images.length > 0 ? product.images[0] : "/placeholder-image.png",
            };
          } catch (e) {
            console.error(`Error fetching details for product ${item.productId}:`, e);
            return null;
          }
        })
      );
      setCartItems(cartWithDetails.filter(Boolean));
    } catch (error) {
      console.error('Error fetching cart:', error);
      setCartItems([]);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const updateCartOnServer = async (endpoint, body) => {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        throw new Error(`API call failed: ${response.status}`);
      }
    } catch (error) {
      console.error(`Error updating cart on server at ${endpoint}:`, error);
      // Re-fetch cart to sync with server state on error
      fetchCart();
    }
  };

  const addToCart = async (product, quantity = 1) => {
    if (!user) {
      alert('You must be logged in to add items to the cart.');
      return false;
    }

    try {
      // Primero, intenta actualizar el servidor.
      await updateCartOnServer('/api/cart/add', {
        productId: product.id,
        userEmail: user.email,
        quantity,
      });

      // Si el servidor responde OK, actualiza el estado local.
      setCartItems(prevItems => {
        const existingItem = prevItems.find(item => item.id === product.id);
        if (existingItem) {
          return prevItems.map(item =>
            item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        // Aseguramos que la imagen tiene un valor por defecto si no existe
        const image = product.images && product.images.length > 0 ? product.images[0] : "/placeholder-image.png";
        return [...prevItems, { ...product, quantity, image }];
      });
      return true; // Indicar éxito

    } catch (error) {
      console.error('Failed to add item to cart:', error);
      // Opcional: Mostrar un mensaje de error al usuario.
      alert('There was an error adding the item to your cart. Please try again.');
      // Como la operación falló, volvemos a sincronizar con el servidor para asegurar consistencia.
      fetchCart();
      return false; // Indicar fallo
    }
  };

  const removeFromCart = async (productId) => {
    if (!user) {
      alert('You must be logged in to modify the cart.');
      return false;
    }

    try {
      await updateCartOnServer('/api/cart/remove', { productId, userEmail: user.email });
      setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
      return true; // Indicar éxito
    } catch (error) {
      console.error('Failed to remove item from cart:', error);
      alert('There was an error removing the item from your cart. Please try again.');
      fetchCart(); // Sincronizar para consistencia
      return false; // Indicar fallo
    }
  };

  const updateQuantity = (productId, newQuantity) => {
    if (!user) return alert('You must be logged in to modify the cart.');

    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );

    updateCartOnServer('/api/cart/update', { 
      productId, 
      userEmail: user.email, 
      quantity: newQuantity 
    });
  };

  const increaseQuantity = (productId) => {
    const item = cartItems.find(i => i.id === productId);
    if (item) updateQuantity(productId, item.quantity + 1);
  };

  const decreaseQuantity = (productId) => {
    const item = cartItems.find(i => i.id === productId);
    if (item) updateQuantity(productId, item.quantity - 1);
  };

  const clearCart = async () => {
    if (!user) {
      alert('You must be logged in to clear the cart.');
      return false;
    }

    try {
      await updateCartOnServer('/api/cart/clear', { userEmail: user.email });
      setCartItems([]);
      return true; // Indicar éxito
    } catch (error) {
      console.error('Failed to clear cart:', error);
      alert('There was an error clearing your cart. Please try again.');
      fetchCart(); // Sincronizar para consistencia
      return false; // Indicar fallo
    }
  };

  const contextValue = {
    cartItems,
    isLoading,
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    fetchCart, // Expose fetchCart if manual refresh is needed
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  return useContext(CartContext);
};