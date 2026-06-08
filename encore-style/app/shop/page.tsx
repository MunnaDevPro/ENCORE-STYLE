import productsData from '@/data/products.json';
import { Product } from '@/types';
import ShopClient from '@/components/ShopClient';

export default function ShopPage() {
  return (
    <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
      <div className="text-center mb-10">
        <p className="text-[0.7rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-2">Explore</p>
        <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-[#111318]">All Products</h2>
      </div>
      <ShopClient products={productsData as Product[]} />
    </section>
  );
}
