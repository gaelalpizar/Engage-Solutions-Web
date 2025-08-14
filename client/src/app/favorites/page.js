'use client';
import ProductCard from "../../globalComponents/ProductCard.jsx";
import { useState, useEffect } from 'react';
import { useAuth } from 'src/providers/AuthProvider';
import { useCart } from "../shoppingCart/CartContext"; // Import useCart

export default function Favorites() {
  const [favoriteProducts, setFavoriteProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { addToCart } = useCart(); // Use addToCart from context

  useEffect(() => {
    const fetchFavoritesAndProducts = async () => {
      if (user) {
        setLoading(true);
        try {
          // Fetch both favorites IDs and all products concurrently
          const [favoritesResponse, productsResponse] = await Promise.all([
            fetch(`/api/favorites/get?userEmail=${user.email}`),
            fetch('/api/products') // Endpoint to get all products
          ]);

          if (favoritesResponse.ok && productsResponse.ok) {
            const favoritesData = await favoritesResponse.json();
            const allProducts = await productsResponse.json();
            
            const favoriteProductIds = new Set(favoritesData.favorites);

            // Filter all products to find the ones that are in the favorites list
            const filteredFavorites = allProducts.filter(product => favoriteProductIds.has(product.id));
            
            setFavoriteProducts(filteredFavorites);
          } else {
            if (!favoritesResponse.ok) console.error('Failed to fetch favorites:', favoritesResponse.status);
            if (!productsResponse.ok) console.error('Failed to fetch products:', productsResponse.status);
            setFavoriteProducts([]);
          }
        } catch (error) {
          console.error('Error fetching favorite products:', error);
          setFavoriteProducts([]);
        } finally {
          setLoading(false);
        }
      } else {
        setFavoriteProducts([]);
        setLoading(false);
      }
    };

    fetchFavoritesAndProducts();
  }, [user]);

  return (
      <div>
        <div className="py-8 px-4 md:px-8">
          <h1 className="text-3xl font-bold text-center mb-8">Mis Favoritos</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
            {loading ? (
              <div className="col-span-full text-center text-2xl py-16">Cargando favoritos...</div>
            ) : favoriteProducts.length > 0 ? (
              favoriteProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.images && product.images.length > 0 ? product.images[0] : "/placeholder-image.png"}
                  title={product.title}
                  subtitle={product.subtitle}
                  price={product.price}
                  product={product} // Pass the whole product object
                  addToCart={() => addToCart(product)} // Use context addToCart
                />
              ))
            ) : (
              <div className="col-span-full text-center text-2xl py-16">No hay productos en favoritos.</div>
            )}
          </div>
        </div>
      </div>
    );
  }