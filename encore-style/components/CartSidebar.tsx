'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function CartSidebar() {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        onClick={closeCart}
        className={`fixed inset-0 bg-black/40 backdrop-blur-md z-[999] transition-all duration-500 ease-in-out ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 h-screen w-[420px] max-w-[92vw] bg-white/95 backdrop-blur-xl shadow-[-20px_0_60px_rgba(0,0,0,0.15)] z-[1000] flex flex-col transition-transform duration-[400ms] ease-[cubic-bezier(0.2,0.9,0.4,1.0)] border-l border-white/50 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#111318] shrink-0">
          <div className="flex items-center gap-2 text-white font-semibold text-[0.92rem] tracking-wide">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            Your Cart
            {cart.length > 0 && (
              <span className="ml-1 bg-[#C8102E] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cart.length}</span>
            )}
          </div>
          <button onClick={closeCart} className="text-white/60 hover:text-white transition-colors p-1">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-4 py-2">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16 text-[#999] anim-fade-up">
              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#f5f5f3] to-white shadow-inner flex items-center justify-center border border-[#eaebe8]">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-[#C8102E]/60">
                  <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                </svg>
              </div>
              <p className="font-semibold text-[#555]">Your cart is empty</p>
              <p className="text-[0.82rem]">Add some products to get started</p>
            </div>
          ) : (
            <div className="divide-y divide-[#f0f0ee]">
              {cart.map(item => {
                const price = item.discountPrice ?? item.price;
                return (
                  <div key={item.id} className="flex gap-4 py-4 anim-fade-in group hover:bg-[#fafaf8] -mx-4 px-4 transition-colors">
                    <div className="relative w-[72px] h-[88px] shrink-0 rounded-xl overflow-hidden bg-[#f5f5f3] shadow-[0_4px_12px_rgba(0,0,0,0.04)] border border-[#eaebe8]">
                      <Image src={item.image} alt={item.name} fill className="object-cover" sizes="72px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-[0.88rem] text-[#111318] leading-snug mb-1 truncate">{item.name}</div>
                      <div className="text-[#C8102E] font-bold text-[0.9rem]">৳{price}</div>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-7 h-7 border border-[#e5e5e3] bg-white rounded-md flex items-center justify-center text-[#555] hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition-colors text-sm font-medium"
                        >−</button>
                        <span className="font-bold text-[0.85rem] w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-7 h-7 border border-[#e5e5e3] bg-white rounded-md flex items-center justify-center text-[#555] hover:bg-[#C8102E] hover:text-white hover:border-[#C8102E] transition-colors text-sm font-medium"
                        >+</button>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="ml-1 w-7 h-7 bg-[#fee2e2] text-[#C8102E] hover:bg-[#C8102E] hover:text-white rounded-md flex items-center justify-center transition-colors"
                        >
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-5 py-4 border-t border-[#f0f0ee] bg-[#fafaf8] shrink-0">
            <div className="flex justify-between items-center font-bold text-[1rem] text-[#111318] mb-4">
              <span>Subtotal</span>
              <span>৳{cartTotal}</span>
            </div>
            <Link 
              href="/checkout"
              onClick={closeCart}
              className="w-full bg-[#111318] hover:bg-[#C8102E] text-white rounded-lg py-3.5 font-semibold text-[0.95rem] tracking-wide transition-all duration-300 shadow-[0_4px_14px_rgba(0,0,0,0.15)] flex justify-center items-center gap-2"
            >
              Process Checkout
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
