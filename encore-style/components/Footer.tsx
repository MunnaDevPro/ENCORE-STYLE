'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-[#0c0c0e] text-white mt-0">
      {/* Main */}
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <span className="font-display text-[1.55rem] font-bold tracking-wide block mb-3">
            ENCORE<span className="text-[#C8102E]">STYLE</span>
          </span>
          <p className="text-[0.83rem] text-white/40 leading-[1.75] mb-5 max-w-[240px]">
            Premium fashion for the modern generation — curated collections that speak before you do.
          </p>
          {/* Socials */}
          <div className="flex gap-2">
            {[
              { label: 'Facebook', icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/> },
              { label: 'Instagram', icon: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></> },
              { label: 'TikTok', icon: <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5"/> },
            ].map(s => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 hover:bg-[#C8102E] hover:border-[#C8102E] flex items-center justify-center text-white/60 hover:text-white hover:shadow-[0_4px_15px_rgba(200,16,46,0.4)] transition-all duration-300 hover:-translate-y-1"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="text-[0.68rem] font-bold tracking-[0.15em] uppercase text-white/80 mb-4">Quick Links</p>
          <ul className="space-y-2.5">
            {[
              { href: '/',        label: 'Home' },
              { href: '/shop',    label: 'Shop' },
              { href: '/about',   label: 'About Us' },
              { href: '/contact', label: 'Contact' },
            ].map(l => (
              <li key={l.href}>
                <Link href={l.href} className="text-[0.83rem] text-white/42 hover:text-[#C8102E] transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <p className="text-[0.68rem] font-bold tracking-[0.15em] uppercase text-white/80 mb-4">Categories</p>
          <ul className="space-y-2.5">
            {['Men', 'Women', 'Accessories', 'Sale'].map(c => (
              <li key={c}>
                <a href={`/shop?category=${c}`} className="text-[0.83rem] text-white/42 hover:text-[#C8102E] transition-colors">
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[0.68rem] font-bold tracking-[0.15em] uppercase text-white/80 mb-4">Contact</p>
          <div className="space-y-3.5">
            {[
              {
                icon: <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>,
                icon2: <polyline points="22,6 12,13 2,6"/>,
                text: 'encorestyle69@gmail.com',
                href: 'mailto:encorestyle69@gmail.com',
              },
              {
                icon: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.15 1.2 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.18 7.88a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>,
                icon2: null,
                text: '+880 1234 567890',
                href: 'tel:+8801234567890',
              },
              {
                icon: <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>,
                icon2: <circle cx="12" cy="10" r="3"/>,
                text: 'Dhaka, Bangladesh',
                href: '#',
              },
            ].map((c, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="shrink-0 w-7 h-7 rounded-md bg-[#C8102E]/12 flex items-center justify-center text-[#C8102E] mt-0.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {c.icon}{c.icon2}
                  </svg>
                </div>
                <a href={c.href} className="text-[0.8rem] text-white/42 hover:text-[#C8102E] transition-colors leading-snug mt-1">{c.text}</a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/[0.06]">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-10 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-[0.75rem] text-white/28">
          <span>© {new Date().getFullYear()} Encore Style · MD. Tayful Islam</span>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service', 'Refund Policy'].map(l => (
              <a key={l} href="#" className="hover:text-white/60 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
