'use client';

import { useEffect, useMemo, useState } from 'react';
import { api, type Product } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import ProductForm, { type ProductFormValues } from '@/components/ProductForm';
import { enqueueSnackbar } from 'notistack';

export default function ProductsPage() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true); 

  // modal/form
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // filters & pagination
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page, setPage] = useState(1);
  const limit = 12;

  const params = useMemo(
    () => ({
      page,
      limit,
      search: search.trim() || undefined,
      category: category || undefined,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
    }),
    [page, limit, search, category, minPrice, maxPrice]
  );

  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchList = async () => {
    setLoading(true);
    try {
      const res = await api.list(params);
      if (res.success && res.data) {
        setItems(res.data.products);
        setTotalPages(res.data.pagination.totalPages);
        setTotalCount(res.data.pagination.totalCount);
      }
    } catch (e: any) { 
      enqueueSnackbar(e?.message || 'Failed to load products', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // initial + refetch on param change (debounced for search)
  useEffect(() => {
    const t = setTimeout(fetchList, search ? 350 : 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  const openCreate = () => {
    setEditing(null);
    setShowForm(true);
  };
  const openEdit = (p: Product) => {
    setEditing(p);
    setShowForm(true);
  };
  const closeForm = () => {
    setShowForm(false);
    setEditing(null);
  };

  const submitCreate = async (values: ProductFormValues) => {
    setSubmitting(true);
    try {
      const res = await api.create(values);
      if (res.success) {
        enqueueSnackbar('Product created', { variant: 'success' });
        closeForm();
        await fetchList();
      }
    } catch (e: any) {
      enqueueSnackbar(e?.message || 'Create failed', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const submitEdit = async (values: ProductFormValues) => {
    if (!editing) return;
    setSubmitting(true);
    try {
      const res = await api.update(editing._id, values);
      if (res.success) { 
        enqueueSnackbar('Product updated', { variant: 'success' });
        closeForm();
        await fetchList();
      }
    } catch (e: any) {
      enqueueSnackbar(e?.message || 'Update failed', { variant: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  const remove = async (id: string) => {
    try {
      const res = await api.remove(id);
      if (res.success) { 
        enqueueSnackbar('Product deleted', { variant: 'info' });
        await fetchList();
      }
    } catch (e: any) { 
      enqueueSnackbar(e?.message || 'Delete failed', { variant: 'error' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50"> 

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Products</h1>
            <p className="text-sm text-gray-600">{totalCount} total</p>
          </div>
          <button onClick={openCreate} className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Add Product
          </button>
        </div>

        {/* Filters */}
        <div className="mb-6 rounded-lg bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <input
              placeholder="Search..."
              className="rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              value={search}
              onChange={(e) => { setPage(1); setSearch(e.target.value); }}
            />
            <select
              className="rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              value={category}
              onChange={(e) => { setPage(1); setCategory(e.target.value); }}
            >
              <option value="">All categories</option>
              {['Electronics','Clothing','Books','Home','Sports','Beauty','Toys','Other'].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Min price"
              className="rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              value={minPrice}
              onChange={(e) => { setPage(1); setMinPrice(e.target.value); }}
              min={0}
            />
            <input
              type="number"
              placeholder="Max price"
              className="rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              value={maxPrice}
              onChange={(e) => { setPage(1); setMaxPrice(e.target.value); }}
              min={0}
            />
          </div>
        </div>

        {/* List */}
        {loading && items.length === 0 ? (
          <div className="py-12 text-center text-gray-600">Loading...</div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-gray-600">
            No products found. <button className="text-blue-600 underline" onClick={openCreate}>Create one</button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map(p => (
                <ProductCard key={p._id} product={p} onEdit={openEdit} onDelete={remove} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  className="rounded border px-3 py-1 text-sm disabled:opacity-50"
                  disabled={page === 1}
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                >
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 7).map(n => (
                  <button
                    key={n}
                    onClick={() => setPage(n)}
                    className={`rounded px-3 py-1 text-sm ${n === page ? 'bg-blue-600 text-white' : 'border'}`}
                  >
                    {n}
                  </button>
                ))}
                <button
                  className="rounded border px-3 py-1 text-sm disabled:opacity-50"
                  disabled={page === totalPages}
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {showForm && (
        <ProductForm
          initial={editing ? {
            name: editing.name,
            description: editing.description,
            price: editing.price,
            category: editing.category,
          } : null}
          onSubmit={editing ? submitEdit : submitCreate}
          onCancel={closeForm}
          submitting={submitting}
          title={editing ? 'Edit Product' : 'Add Product'}
        />
      )}
    </div>
  );
}
