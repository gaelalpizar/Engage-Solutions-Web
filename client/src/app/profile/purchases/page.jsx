// src/app/profile/receipts.js
'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from 'src/providers/AuthProvider';
import { useRouter } from 'next/navigation';

function Receipt({ receipt }) {
  if (!receipt) return null;
  const date = new Date(receipt.sale_date).toLocaleString();
  return (
    <div className="border rounded-lg p-4 shadow-md max-w-xl mx-auto my-4 bg-white">
      <h2 className="text-xl font-bold mb-2">Recibo #{receipt._id}</h2>
      <div className="mb-2">
        <span className="font-semibold">Método de pago:</span> {receipt.payment_method}
      </div>
      <div className="mb-2">
        <span className="font-semibold">Fecha:</span> {date}
      </div>
      <div className="mb-2">
        <span className="font-semibold">Productos:</span>
        <ul className="list-disc ml-6">
          {Object.entries(receipt.products).map(([productId, info]) => (
            <li key={productId}>
              <div><span className="font-semibold">Producto:</span> {info.title || productId}</div>
              <div><span className="font-semibold">Cantidad:</span> {info.cantidad}</div>
              <div><span className="font-semibold">Precio unitario:</span> ₡{info.precio_unitario}</div>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-2 font-bold">
        Total: ₡{receipt.sale_total}
      </div>
    </div>
  );
}

export default function ReceiptsPage() {
  const [receipts, setReceipts] = useState(null);
  const { user, token, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    const fetchReceipts = async () => {
      const res = await fetch(`https://localhost:8000/sales/`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        const data = await res.json();
        setReceipts(data);
      } else if (res.status === 401) {
        logout();
        router.push('/login');
      }
    };
    fetchReceipts();
  }, [user, token, logout, router]);

  if (!receipts) return <p className="text-center mt-8">Cargando recibos...</p>;
  if (receipts.length === 0) return <p className="text-center mt-8">No hay recibos para mostrar.</p>;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Mis Recibos</h1>
      {receipts.map(receipt => (
        <Receipt key={receipt._id} receipt={receipt} />
      ))}
    </div>
  );
}
