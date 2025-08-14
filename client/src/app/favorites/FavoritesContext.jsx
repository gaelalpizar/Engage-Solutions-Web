'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from 'src/providers/AuthProvider';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favoriteProductIds, setFavoriteProductIds] = useState([]); // Initialize with an empty array

  useEffect(() => {
    const fetchFavorites = async () => {
      if (user) {
        try {
          const response = await fetch(`/api/favorites/get?userEmail=${user.email}`);
          if (response.ok) {
            const data = await response.json();
            setFavoriteProductIds(data.favorites);
          } else {
            console.error('Failed to fetch favorites:', response.status);
            setFavoriteProductIds([]);
          }
        } catch (error) {
          console.error('Error fetching favorites:', error);
          setFavoriteProductIds([]);
        }
      } else {
        setFavoriteProductIds([]);
      }
    };

    fetchFavorites();
  }, [user]);

  const toggleFavorite = async (productId) => {
    if (!user) {
      alert('You must be logged in to manage favorites.');
      return;
    }

    const isFavorite = favoriteProductIds.includes(productId);
    const newFavoriteProductIds = isFavorite
      ? favoriteProductIds.filter(id => id !== productId)
      : [...favoriteProductIds, productId];

    setFavoriteProductIds(newFavoriteProductIds);

    try {
      const endpoint = isFavorite ? '/api/favorites/remove' : '/api/favorites/add';
      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId: productId, userEmail: user.email }),
      });
    } catch (error) {
      console.error('Error toggling favorite:', error);
      // Revert the change on error
      setFavoriteProductIds(isFavorite ? [...favoriteProductIds, productId] : favoriteProductIds.filter(id => id !== productId));
    }
  };

  const value = {
    favoriteProductIds,
    toggleFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  return useContext(FavoritesContext);
};