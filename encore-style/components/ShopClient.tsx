'use client';

import { useState } from 'react';
import { Product } from '@/types';
import ProductCard from './ProductCard';

const CATEGORIES = ['All', 'Jerseys', 'Clubs'];

export default function ShopClient({ products }: { products: Product[] }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`px-6 py-2.5 rounded-full text-[0.8rem] font-bold tracking-[0.08em] uppercase transition-all duration-300 border-2 ${
              activeCategory === cat
                ? 'border-[#C8102E] bg-[#C8102E] text-white shadow-[0_4px_15px_rgba(200,16,46,0.35)]'
                : 'border-[#eaebe8] text-[#666] hover:border-[#C8102E]/60 hover:text-[#C8102E] bg-white'
            }`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </>
  );
}
