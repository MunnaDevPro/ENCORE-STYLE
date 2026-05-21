import productsData from '@/data/products.json';
import { Product } from '@/types';
import ShopClient from '@/components/ShopClient';

export default function ShopPage() {
  return (
    <section className="section">
      <h2 className="section-title">All Products</h2>
      <ShopClient products={productsData as Product[]} />
    </section>
  );
}
