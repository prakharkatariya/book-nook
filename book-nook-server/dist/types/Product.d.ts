import { Document } from 'mongoose';
export interface IProduct extends Document {
    name: string;
    description: string;
    price: number;
    category: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface CreateProductRequest {
    name: string;
    description: string;
    price: number;
    category: string;
}
export interface UpdateProductRequest {
    name?: string;
    description?: string;
    price?: number;
    category?: string;
}
//# sourceMappingURL=Product.d.ts.map