'use client';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;
  return (
    <footer className="footer">
      <p style={{ fontSize: '1.1rem', fontFamily: 'Playfair Display, serif', color: '#e2e8f0', marginBottom: '0.6rem' }}>
        ENCORE<span style={{ color: '#E31E24' }}>STYLE</span>
      </p>
      <p>© {new Date().getFullYear()} Encore Style | MD. Tayful Islam</p>
      <p>✉️ encorestyle69@gmail.com</p>
    </footer>
  );
}
