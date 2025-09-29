'use client';

import { useState } from 'react';
import type { Product } from '@/lib/api';

export default function ProductCard({
  product,
  onEdit,
  onDelete,
}: {
  product: Product;
  onEdit: (p: Product) => void;
  onDelete: (id: string) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);

  const del = async () => {
    if (!confirm('Delete this product?')) return;
    setBusy(true);
    try {
      await onDelete(product._id);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="rounded-lg bg-white p-5 shadow transition hover:shadow-md">
      <div className="mb-2 flex items-start justify-between">
        <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-700">
          {product.category}
        </span>
        <div className="flex gap-3 text-sm">
          <button className="text-blue-600 hover:underline" onClick={() => onEdit(product)}>Edit</button>
          <button className="text-red-600 hover:underline disabled:opacity-50" disabled={busy} onClick={del}>
            {busy ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
      <h3 className="mb-1 line-clamp-1 text-lg font-semibold">{product.name}</h3>
      <p className="mb-3 line-clamp-3 text-sm text-gray-600">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-green-600">
          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)}
        </span>
        <span className="text-xs text-gray-500">
          {new Date(product.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
}
