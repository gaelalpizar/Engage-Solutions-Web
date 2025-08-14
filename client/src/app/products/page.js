// src/app/products/page.js
'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from "../../globalComponents/ProductCard.jsx";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Estado para almacenar el error
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null); // Limpiar errores anteriores
      try {
        let url = '/api/products';
        if (searchQuery) {
          url = `/api/products/search/${encodeURIComponent(searchQuery)}`;
        }
        const response = await fetch(url);
        
        let data;
        try {
          data = await response.json(); // Try to parse JSON
        } catch (e) {
          console.error("Could not parse JSON response:", await response.text());
          throw new Error(`Invalid JSON response from server. Status: ${response.status}`);
        }

        if (!response.ok) {
          console.error("Error response from API:", data); // Log the detailed error from the API
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        setProducts(data);
      } catch (error) {
        console.error("Hubo un error al obtener los productos:", error);
        setError(error.message); // Guardar el mensaje de error
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchQuery]);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = cart.findIndex(item => item.id === product.id);

    if (existingProductIndex > -1) {
      cart[existingProductIndex].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
  };

  return (
    <div>
      <div className="py-8 px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
          {loading ? (
            <div>Cargando productos...</div>
          ) : error ? (
            <div className="col-span-full text-center text-2xl py-16 text-red-500">
              No se pudieron cargar los productos. Por favor, asegúrate de que el servidor backend esté funcionando.
            </div>
          ) : products.length > 0 ? (
            products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id} 
                image={product.images[0]}
                title={product.title}
                subtitle={product.subtitle}
                price={product.price}
                addToCart={addToCart}
              />
            ))
          ) : (
            <div className="col-span-full text-center text-2xl py-16">Artículo no encontrado</div> 
          )}
        </div>
      </div>
    </div>
  );
}