// lib/types.ts
export const CATEGORIES = [
  'Electronics',
  'Clothing',
  'Books',
  'Home',
  'Sports',
  'Beauty',
  'Toys',
  'Other',
] as const;

export type Category = typeof CATEGORIES[number];
