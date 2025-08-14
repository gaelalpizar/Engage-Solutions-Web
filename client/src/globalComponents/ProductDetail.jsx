// src/globalComponents/ProductDetail.jsx
'use client';
import React, { useState } from "react";
import styles from './ProductDetails.module.css';
import SwiperCarousel from "./Carousel";
import { useAuth } from 'src/providers/AuthProvider'; // Import useAuth
import { useFavorites } from '../app/favorites/FavoritesContext.jsx'; // Import useFavorites

const ProductDetail = ({ title, description, images, descriptions, onAddToCart, productId, price, quantity: stockQuantity }) => {
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [quantity, setQuantity] = useState(1);
  const { user } = useAuth(); // Use AuthContext
  const { favoriteProductIds, toggleFavorite } = useFavorites(); // Use FavoritesContext
  const isFavorite = favoriteProductIds.includes(productId); // Check if product is a favorite

  const formatPriceInColones = (value) => {
    if (typeof value !== 'number') return '';

    const parts = value.toString().split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    let formatted = parts.join('.');

    return `₡${formatted}`;
  };

  const formattedPrice = formatPriceInColones(price);

  const productDetails = {
    id: productId,
    title,
    description,
    images,
    price,
    quantity: quantity,
  };

  const handleAddToCart = () => {
    if (!user) {
      alert('You must be logged in to add products to the cart.');
      return;
    }

    onAddToCart(productDetails);
    setFeedbackMessage(`Se añadieron ${quantity} unidad(es) de ${title} al carrito!`);

    setTimeout(() => {
      setFeedbackMessage("");
    }, 3000);
  };

  const incrementQuantity = () => {
    setQuantity(prevQuantity => (prevQuantity < stockQuantity ? prevQuantity + 1 : stockQuantity));
  };

  const decrementQuantity = () => {
    setQuantity(prevQuantity => (prevQuantity > 1 ? prevQuantity - 1 : 1));
  };

  const handleQuantityInputChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value > 0) {
      setQuantity(value > stockQuantity ? stockQuantity : value);
    } else if (e.target.value === '') {
      setQuantity('');
    }
  };

  return (
    <div className={styles.productDetailWrapper}>
      <h1 className={`text-2xl font-bold mb-6 text-left ${styles.productTitleLarge}`}>{title}</h1>

      {images && images.length > 0 && (
        <div className={styles.carouselContainer}>
          <SwiperCarousel images={images} descriptions={descriptions} />
        </div>
      )}

      <div className={`mt-8 ${styles.productDescriptionContainer}`}>
        <h3 className={`font-semibold mb-2 text-left ${styles.productDescriptionTitle}`}>Descripción:</h3>
        <p className={`text-gray-700 text-sm text-left ${styles.productDescription}`}>{description}</p>

        <p className="text-sm text-gray-600 mt-4">Disponibles: {stockQuantity}</p>

        <div className="mt-4 mb-4 flex items-center justify-start gap-8">
          <div className="text-left">
            <span className="text-xl font-bold text-gray-900">{formattedPrice}</span>
          </div>

          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={decrementQuantity}
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded-l-lg hover:bg-gray-300 focus:outline-none"
            >
              -
            </button>
            <input
              type="number"
              id="quantity"
              value={quantity === '' ? '' : quantity}
              onChange={handleQuantityInputChange}
              onBlur={() => { if (quantity === '') setQuantity(1); }}
              min="1"
              className="w-16 text-center border-l border-r border-gray-300 py-1 focus:outline-none"
            />
            <button
              onClick={incrementQuantity}
              className="px-3 py-1 bg-gray-200 text-gray-700 rounded-r-lg hover:bg-gray-300 focus:outline-none"
            >
              +
            </button>
          </div>
        </div>
      </div>


      {feedbackMessage && (
        <div className="mt-2 text-green-500 font-semibold text-left">
          {feedbackMessage}
        </div>
      )}

      <div className={styles.buttonContainer}>
        <button
          className="bg-accent-green outline-accent-green outline-2 hover:scale-105 text-white text-xl font-semibold py-2 px-4 rounded-md text-sm transition-all duration-300"
          onClick={handleAddToCart}
          disabled={stockQuantity <= 0}
        >
          {stockQuantity > 0 ? 'Añadir al carrito' : 'Existencias Agotadas'}
        </button>
        <button // Add the favorite button
          onClick={(e) => {
            e.preventDefault(); // Prevent navigation
            toggleFavorite(productId);
          }}
          className={styles.favoriteButton } // Use ProductDetails styles
        >
          {isFavorite ? '★' : '☆'} {/* Use Unicode star characters */}
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;