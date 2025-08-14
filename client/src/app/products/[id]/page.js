'use client';
import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProductDetail from '../../../globalComponents/ProductDetail';
import { useCart } from "../../shoppingCart/CartContext";

export default function ProductDetailPage() {
  const { id } = useParams();
  const productId = id;
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const { addToCart: addToCartContext } = useCart();

  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!productId) {
        router.push('/products');
        return;
      }
      try {
        const response = await fetch(`/api/products/${productId}`);
        if (!response.ok) {
          if (response.status === 404) {
            console.warn(`Producto con ID ${productId} no encontrado.`);
            router.push('/products');
            return;
          }
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error('Error al obtener los detalles del producto:', error);
        router.push('/products');
      }
    };

    fetchProductDetails();
  }, [productId, router]);

  const handleAddToCart = (productDetails) => {
    if (product) {
      addToCartContext(product, productDetails.quantity); // Pass product and quantity
    }
  };

  if (!product) {
    return <div>Cargando detalles del producto...</div>;
  }

  return (
    <div>
      <div className="py-8 max-w-6xl mx-auto px-4 md:px-8">
        <ProductDetail
          title={product.title}
          description={product.description}
          images={product.images}
          descriptions={product.descriptions}
          price={product.price}
          quantity={product.quantity} // Pasar la cantidad de existencias
          productId={product.id}
          onAddToCart={handleAddToCart} // Pass handleAddToCart to ProductDetail
        />
      </div>
    </div>
  );
}