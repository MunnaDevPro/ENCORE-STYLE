'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

const NAV_LINKS = [
  { href: '/', label: 'HOME' },
  { href: '/shop', label: 'SHOP' },
  { href: '/about', label: 'ABOUT' },
  { href: '/contact', label: 'CONTACT' },
];

export default function Navbar() {
  const { cartCount, openCart } = useCart();
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <nav className="navbar">
      <Link href="/" className="nav-logo">
        ENCORE<span>STYLE</span>
      </Link>

      <div className="nav-links">
        {NAV_LINKS.map(({ href, label }) => (
          <Link key={href} href={href} className="nav-link" style={{ color: pathname === href ? '#E31E24' : undefined }}>
            {label}
          </Link>
        ))}

        <button className="cart-btn" onClick={openCart} aria-label="Open cart">
          🛍️
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}
