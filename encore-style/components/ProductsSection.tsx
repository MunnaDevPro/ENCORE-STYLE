'use client';

import { Product } from '@/types';
import ProductCard from './ProductCard';

export default function ProductsSection({ products }: { products: Product[] }) {
  return (
    <div className="products-grid">
      {products.map(p => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
