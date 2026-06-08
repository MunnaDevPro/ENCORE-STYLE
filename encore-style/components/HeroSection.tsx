'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t); }, []);

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#0c0c0e]">
      {/* BG image */}
      <div
        className={`absolute inset-0 bg-cover bg-[center_30%] transition-transform duration-[8000ms] ease-out ${loaded ? 'scale-100' : 'scale-[1.04]'}`}
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80')`,
          opacity: 0.4,
        }}
      />
      
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/95 via-black/50 to-[#C8102E]/15" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0naHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmcnIHdpZHRoPScyMDAnIGhlaWdodD0nMjAwJz48ZmlsdGVyIGlkPSduJz48ZmVUdXJidWxlbmNlIHR5cGU9J2ZyYWN0YWxOb2lzZScgYmFzZUZyZXF1ZW5jeT0nMC43NScgbnVtT2N0YXZlcz0nNCcgc3RpdGNoVGlsZXM9J3N0aXRjaCcvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPScxMDAlJyBoZWlnaHQ9JzEwMCUnIGZpbHRlcj0ndXJsKCNuKScvPjwvc3ZnPg==')] opacity-[0.035] pointer-events-none" />
      {/* Decorative Blur */}
      <div className={`absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#C8102E]/20 rounded-full blur-[120px] transition-opacity duration-[3000ms] ${loaded ? 'opacity-100' : 'opacity-0'}`} />

      {/* Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 py-20 w-full">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 border border-[#C8102E]/40 bg-[#C8102E]/12 text-[#C8102E] text-[0.7rem] font-bold tracking-[0.18em] uppercase px-4 py-1.5 rounded-full mb-7 transition-all duration-700 delay-100 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C8102E] pulse-dot" />
          New Collection 2025
        </div>

        {/* Title */}
        <h1
          className={`font-display text-[clamp(2.8rem,7.5vw,5.8rem)] font-bold text-white leading-[1.06] tracking-[-0.02em] max-w-[680px] mb-5 transition-all duration-700 delay-200 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          Define Your
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#C8102E] to-[#ff4d6d]">Signature Style</span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-white/65 text-[1rem] sm:text-[1.1rem] max-w-[440px] leading-[1.75] mb-9 transition-all duration-700 delay-[320ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          Premium fashion for the modern generation — curated collections that speak before you do.
        </p>

        {/* CTA row */}
        <div
          className={`flex flex-wrap items-center gap-4 transition-all duration-700 delay-[440ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          <Link
            href="/shop"
            className="group relative inline-flex items-center gap-2 bg-[#C8102E] text-white text-[0.85rem] font-semibold tracking-[0.07em] uppercase px-8 py-3.5 rounded overflow-hidden transition-all duration-300 shadow-[0_4px_20px_rgba(200,16,46,0.35)] hover:shadow-[0_8px_30px_rgba(200,16,46,0.55)] hover:-translate-y-0.5"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            Shop Collection
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
              <path d="M1 7h12M7 1l6 6-6 6"/>
            </svg>
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 border border-white/25 hover:border-white/70 text-white/80 hover:text-white text-[0.82rem] font-medium tracking-[0.06em] uppercase px-6 py-3.5 rounded transition-all duration-300 hover:bg-white/[0.08] hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]"
          >
            Our Story
          </Link>
        </div>

        {/* Stats */}
        <div
          className={`flex flex-wrap gap-x-10 gap-y-4 mt-14 pt-7 border-t border-white/[0.1] transition-all duration-700 delay-[560ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}
        >
          {[
            { num: '500+', label: 'Products' },
            { num: '10K+', label: 'Happy Customers' },
            { num: '100%', label: 'Premium Quality' },
          ].map(s => (
            <div key={s.label}>
              <div className="font-display text-[1.9rem] font-bold text-white leading-none">{s.num}</div>
              <div className="text-[0.72rem] text-white/45 uppercase tracking-[0.1em] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
