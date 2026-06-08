'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { useState, useEffect } from 'react';

const NAV_LINKS = [
  { href: '/',        label: 'Home' },
  { href: '/shop',    label: 'Shop' },
  { href: '/about',   label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { cartCount, openCart } = useCart();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  if (pathname.startsWith('/admin')) return null;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0c0c0e]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
            : 'bg-gradient-to-b from-[#0c0c0e]/95 to-transparent backdrop-blur-[2px]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[68px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="font-display text-[1.6rem] font-bold text-white tracking-wide flex items-baseline gap-0.5 shrink-0">
            ENCORE<span className="text-[#C8102E]">STYLE</span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`relative px-3.5 py-2 text-[0.8rem] font-medium tracking-[0.08em] uppercase transition-all duration-300 rounded overflow-hidden group ${
                    active
                      ? 'text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {label}
                  <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#C8102E] to-transparent transform origin-left transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 opacity-50'}`} />
                </Link>
              );
            })}

            {/* Cart */}
            <button
              onClick={openCart}
              aria-label="Open cart"
              className="relative ml-2 w-10 h-10 flex items-center justify-center rounded text-white/70 hover:text-white hover:bg-white/[0.07] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] bg-[#C8102E] text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1 border-2 border-[#0c0c0e]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          {/* Mobile right */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={openCart}
              aria-label="Open cart"
              className="relative w-10 h-10 flex items-center justify-center rounded text-white/70"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] bg-[#C8102E] text-white text-[9px] font-bold rounded-full flex items-center justify-center px-1 border-2 border-[#0c0c0e]">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
              className="w-10 h-10 flex flex-col items-center justify-center gap-[5px] text-white"
            >
              <span className={`block w-5 h-[1.5px] bg-current rounded transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[6.5px]' : ''}`} />
              <span className={`block w-5 h-[1.5px] bg-current rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-[1.5px] bg-current rounded transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-[6.5px]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden border-t border-white/[0.06] bg-[#0c0c0e]/98 backdrop-blur-xl overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-5 py-3 flex flex-col gap-0.5">
            {NAV_LINKS.map(({ href, label }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`px-3 py-3 text-[0.88rem] font-medium tracking-wide rounded transition-colors ${
                    active ? 'text-[#C8102E]' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-[68px]" />
    </>
  );
}
