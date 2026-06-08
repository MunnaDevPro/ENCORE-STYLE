'use client';

import { useCart } from '@/context/CartContext';
import { usePathname } from 'next/navigation';

export default function FloatingCart() {
  const { cartCount, openCart } = useCart();
  const pathname = usePathname();

  // Don't show on admin or checkout pages
  if (pathname.startsWith('/admin') || pathname === '/checkout') return null;

  return (
    <div className="fixed right-6 bottom-8 z-[900] anim-fade-up">
      {/* Outer animated ring */}
      {cartCount > 0 && (
        <div className="absolute inset-0 bg-[#C8102E] rounded-full animate-ping opacity-20 duration-1000" />
      )}
      
      <button
        onClick={openCart}
        className="relative group flex items-center justify-center w-16 h-16 bg-[#111318]/95 backdrop-blur-xl text-white shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:shadow-[0_12px_40px_rgba(200,16,46,0.35)] rounded-full hover:bg-[#C8102E] hover:scale-105 transition-all duration-300 border border-white/10"
        aria-label="Open Cart"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-1 transition-transform duration-300">
          <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        
        {/* Badge */}
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#C8102E] group-hover:bg-white group-hover:text-[#C8102E] text-white text-[11px] font-black w-6 h-6 flex items-center justify-center rounded-full shadow-[0_4px_10px_rgba(200,16,46,0.4)] border-2 border-[#111318] group-hover:border-white transition-all duration-300">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
}
