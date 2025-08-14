// src/globalComponents/ProductCard.jsx
'use client';
import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from './ProductCard.module.css';
import { useFavorites } from '../app/favorites/FavoritesContext.jsx'; // Import useFavorites

const ProductCard = ({ image, title, subtitle, id, price }) => {
  const { favoriteProductIds, toggleFavorite } = useFavorites(); // Use FavoritesContext
  const isFavorite = favoriteProductIds.includes(id); // Check if product is a favorite

  const formatPriceInColones = (value) => {
    if (typeof value !== 'number') return '';

    const parts = value.toString().split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    let formatted = parts.join('.'); 

    return `₡${formatted}`; 
  };

  const formattedPrice = formatPriceInColones(price);

  const defaultImage = "/placeholder-image.png"; // Path to your default image

  return (
    <div className={`${styles.productCardContainer} transition-transform hover:scale-105`}> {/* Wrap everything in a container */}
      <Link href={`/products/${id}`} key={id} className={`cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition ${styles.productCard}`}>
        <div className={styles.productImageContainer}>
          {image ? (
            <Image
              src={image}
              alt={title}
              className={styles.productImage}
              width={529}
              height={352}
              style={{ objectFit: 'cover', width: '100%', height: '100%' }}
            />
          ) : (
            <Image
              src={defaultImage}
              alt={title}
              className={styles.productImage}
              width={529}
              height={352}
              style={{ objectFit: 'cover', width: '100%', height: '100%' }}
            />
          )}
        </div>
        <div className={styles.productInfo}>
          <h3 className={`font-semibold text-lg ${styles.productTitle}`}>{title}</h3>
          <p className={`text-lg text-gray-600 ${styles.productPrice}`}>
            {formattedPrice}
          </p>
          <p className={`text-sm text-gray-500 ${styles.productSubtitle}`}>{subtitle}</p>
        </div>
      </Link>
      <button // Add the favorite button
        onClick={(e) => {
          e.preventDefault(); // Prevent navigation
          toggleFavorite(id);
        }}
        className={styles.favoriteButton}
      >
        {isFavorite ? '★' : '☆'} {/* Use Unicode star characters */}
      </button>
    </div>
  );
};

export default ProductCard;