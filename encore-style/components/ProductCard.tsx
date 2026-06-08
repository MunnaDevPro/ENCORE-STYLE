'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#eaebe8]">
      <div className="shimmer-bg h-[300px] w-full" />
      <div className="p-4 space-y-2.5">
        <div className="shimmer-bg h-4 rounded w-3/4" />
        <div className="shimmer-bg h-4 rounded w-1/3" />
        <div className="shimmer-bg h-10 rounded-lg mt-3" />
      </div>
    </div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [adding, setAdding] = useState(false);
  const displayPrice = product.discountPrice ?? product.price;

  const handleAdd = async () => {
    setAdding(true);
    addToCart(product);
    await new Promise(r => setTimeout(r, 700));
    setAdding(false);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-[#eaebe8] hover:border-[#C8102E]/30 shadow-[0_4px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(200,16,46,0.08)] transition-all duration-500 hover:-translate-y-1.5 flex flex-col h-full">
      {/* Image */}
      <div className="relative h-[300px] bg-[#f5f5f3] overflow-hidden">
        {!imgLoaded && <div className="absolute inset-0 shimmer-bg" />}
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={`object-cover transition-transform duration-500 group-hover:scale-[1.04] ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          sizes="(max-width: 768px) 100vw, 33vw"
          onLoad={() => setImgLoaded(true)}
        />
        {product.discountPrice && (
          <span className="absolute top-3 left-3 bg-[#C8102E] text-white text-[10px] font-bold tracking-[0.07em] uppercase px-2.5 py-1 rounded">
            SALE
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="font-semibold text-[0.92rem] text-[#111318] mb-1.5 leading-snug">{product.name}</div>
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-[1.1rem] font-bold text-[#C8102E]">৳{displayPrice}</span>
          {product.discountPrice && (
            <span className="text-[0.78rem] text-[#999] line-through">৳{product.price}</span>
          )}
        </div>
        <button
          onClick={handleAdd}
          disabled={adding}
          className="w-full flex items-center justify-center gap-2 bg-[#111318] hover:bg-[#C8102E] disabled:bg-[#C8102E]/80 text-white text-[0.82rem] font-semibold tracking-[0.04em] py-2.5 rounded-lg transition-all duration-300 shadow-sm hover:shadow-[0_4px_12px_rgba(200,16,46,0.3)] mt-auto"
        >
          {adding ? (
            <>
              <svg className="spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
              </svg>
              Adding…
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
