'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

const CATEGORIES = ['Electronics','Clothing','Books','Home','Sports','Beauty','Toys','Other'] as const;

export type ProductFormValues = {
  name: string;
  description: string;
  price: number;
  category: typeof CATEGORIES[number];
};

type Props = {
  initial?: ProductFormValues | null;
  onSubmit: (values: ProductFormValues) => Promise<void>;
  onCancel: () => void;
  submitting?: boolean;
  title?: string;
};

export default function ProductForm({ initial, onSubmit, onCancel, submitting, title }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
  } = useForm<ProductFormValues>({
    defaultValues: initial ?? {
      name: '',
      description: '',
      price: 0,
      category: 'Electronics',
    },
    mode: 'onBlur',
  });

  useEffect(() => {
    if (initial) {
      Object.entries(initial).forEach(([k, v]) => setValue(k as keyof ProductFormValues, v as any));
    }
  }, [initial, setValue]);

  const submit = async (values: ProductFormValues) => {
    await onSubmit(values);
    if (!initial) reset();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title ?? (initial ? 'Edit Product' : 'Add Product')}</h2>
          <button onClick={onCancel} className="text-sm text-gray-500 hover:underline">Close</button>
        </div>

        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              {...register('name', { required: 'Name is required', minLength: { value: 3, message: 'Min 3 chars' }, maxLength: { value: 100, message: 'Max 100 chars' } })}
              placeholder="Product name"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Description</label>
            <textarea
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              rows={3}
              {...register('description', { required: 'Description is required', minLength: { value: 10, message: 'Min 10 chars' }, maxLength: { value: 500, message: 'Max 500 chars' } })}
              placeholder="Describe the product"
            />
            {errors.description && <p className="mt-1 text-xs text-red-600">{errors.description.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Price ($)</label>
            <input
              type="number"
              step="0.01"
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              {...register('price', {
                valueAsNumber: true,
                required: 'Price is required',
                min: { value: 0.01, message: 'Must be > 0' },
                max: { value: 10000000, message: 'Too large' },
              })}
              placeholder="0.00"
            />
            {errors.price && <p className="mt-1 text-xs text-red-600">{errors.price.message}</p>}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Category</label>
            <select
              className="w-full rounded border border-gray-300 px-3 py-2 outline-none ring-blue-500 focus:ring-2"
              {...register('category', { required: 'Category required' })}
            >
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {errors.category && <p className="mt-1 text-xs text-red-600">{errors.category.message}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onCancel} className="rounded bg-gray-200 px-4 py-2 hover:bg-gray-300">
              Cancel
            </button>
            <button disabled={submitting} className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
              {submitting ? 'Saving...' : (initial ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
