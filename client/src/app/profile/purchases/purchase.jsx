import React from 'react';

export default function Receipt({ receipt }) {
  if (!receipt) return <div>No receipt data.</div>;

  // Format date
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
              <div><span className="font-semibold">ID:</span> {productId}</div>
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