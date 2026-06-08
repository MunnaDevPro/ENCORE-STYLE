'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

/* ── Intersection Observer hook for scroll animations ── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); obs.disconnect(); } },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function RevealSection({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal-section ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const stats = [
  { value: '500+', label: 'Happy Customers' },
  { value: '10K+', label: 'Jerseys Sold' },
  { value: '100%', label: 'Premium Quality' },
  { value: '3–5', label: 'Days Delivery' },
];

const values = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'Premium Quality',
    desc: 'Every jersey is handpicked and quality-checked. Only authentic, premium-grade fabric reaches you.',
    color: 'from-red-500/10 to-red-600/5',
    border: 'hover:border-red-500/30',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    title: 'Fast & Reliable',
    desc: 'Same-day dispatch in Dhaka. Nationwide delivery within 3–5 days, tracked every step.',
    color: 'from-blue-500/10 to-blue-600/5',
    border: 'hover:border-blue-500/30',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>
      </svg>
    ),
    title: 'Made for Fans',
    desc: 'We live and breathe football. Every collection is curated by true fans, for true fans.',
    color: 'from-emerald-500/10 to-emerald-600/5',
    border: 'hover:border-emerald-500/30',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
      </svg>
    ),
    title: 'Fan Community',
    desc: 'Join thousands of football fans. Get early access to new arrivals and exclusive deals.',
    color: 'from-purple-500/10 to-purple-600/5',
    border: 'hover:border-purple-500/30',
  },
];

const timeline = [
  { year: '2022', title: 'The Beginning', desc: 'Started with a dream — bring authentic football jerseys to fans across Bangladesh.' },
  { year: '2023', title: 'Going National', desc: 'Expanded to all 64 districts with reliable nationwide delivery and a growing catalog.' },
  { year: '2024', title: 'World Cup Season', desc: 'Launched the Argentina 3-Star World Cup Edition, selling out in 48 hours.' },
  { year: '2025', title: 'Next Level', desc: 'Building the largest football jersey community in South Asia. 500+ happy fans and counting.' },
];

export default function AboutPage() {
  return (
    <div className="bg-[#fafaf8]">

      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[#0c0c0e] overflow-hidden">
        {/* Background layers */}
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1600&q=80')`, filter: 'brightness(0.25)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0e]/30 via-transparent to-[#0c0c0e]" />

        {/* Animated blobs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#C8102E]/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-600/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#C8102E]/15 border border-[#C8102E]/30 rounded-full px-4 py-1.5 mb-6 anim-fade-in">
            <span className="w-2 h-2 rounded-full bg-[#C8102E] animate-pulse" />
            <span className="text-[0.72rem] font-bold tracking-[0.2em] uppercase text-[#C8102E]">Our Story</span>
          </div>

          <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold text-white leading-[1.05] mb-6 anim-fade-up">
            Where Passion
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#C8102E] via-red-400 to-orange-400">
              Meets Jersey
            </span>
          </h1>

          <p className="text-white/60 text-[1.1rem] leading-relaxed max-w-xl mx-auto mb-10 anim-fade-up" style={{ animationDelay: '0.1s' }}>
            Born in Dhaka. Built for football fans. Delivering the world's most iconic jerseys, right to your door.
          </p>

          <div className="flex flex-wrap gap-4 justify-center anim-fade-up" style={{ animationDelay: '0.2s' }}>
            <Link href="/shop" className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#a00c24] text-white px-8 py-3.5 rounded-full font-bold tracking-wide transition-all shadow-[0_8px_25px_rgba(200,16,46,0.4)] hover:shadow-[0_12px_35px_rgba(200,16,46,0.5)] hover:-translate-y-0.5">
              Shop Now
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 text-white/80 hover:text-white px-8 py-3.5 rounded-full font-bold tracking-wide transition-all backdrop-blur-sm">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
          <span className="text-[0.65rem] tracking-[0.2em] uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-[#111318] border-b border-white/5">
        <div className="max-w-[1100px] mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-white/5">
          {stats.map((s, i) => (
            <RevealSection key={s.label} delay={i * 80} className="text-center px-4">
              <div className="font-display text-[2.5rem] font-bold text-white leading-none mb-1">{s.value}</div>
              <div className="text-white/40 text-[0.78rem] font-medium tracking-wide uppercase">{s.label}</div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* ── Story Section ── */}
      <section className="max-w-[1100px] mx-auto px-6 sm:px-10 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <RevealSection className="reveal-left">
            <p className="text-[0.72rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-3">Who We Are</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-[#111318] leading-tight mb-6">
              More Than Just<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C8102E] to-orange-500">a Jersey Store</span>
            </h2>
            <p className="text-[#555] leading-[1.9] text-[1rem] mb-5">
              <strong className="text-[#111318]">Encore Style</strong> is Bangladesh's premier football jersey destination, founded by{' '}
              <strong className="text-[#111318]">MD. Tayful Islam</strong>. We started with a simple belief — every football fan deserves to wear their hero's jersey with pride.
            </p>
            <p className="text-[#555] leading-[1.9] text-[1rem] mb-8">
              From Argentina's iconic sky-blue stripes to Real Madrid's legendary white kit, we curate only authentic, premium-quality jerseys from the world's greatest clubs and national teams.
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="flex items-center gap-2 text-[0.85rem] text-[#555]">
                <span className="w-5 h-5 rounded-full bg-[#C8102E]/10 flex items-center justify-center text-[#C8102E]">✓</span>
                100% Authentic
              </div>
              <div className="flex items-center gap-2 text-[0.85rem] text-[#555]">
                <span className="w-5 h-5 rounded-full bg-[#C8102E]/10 flex items-center justify-center text-[#C8102E]">✓</span>
                Free Returns
              </div>
              <div className="flex items-center gap-2 text-[0.85rem] text-[#555]">
                <span className="w-5 h-5 rounded-full bg-[#C8102E]/10 flex items-center justify-center text-[#C8102E]">✓</span>
                Nationwide Delivery
              </div>
            </div>
          </RevealSection>

          <RevealSection className="reveal-right" delay={100}>
            <div className="relative">
              {/* Main image */}
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-[0_30px_80px_rgba(0,0,0,0.12)] border border-[#eaebe8]">
                <img
                  src="https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=700&q=80"
                  alt="Football Jersey"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-[#eaebe8] min-w-[160px]">
                <div className="text-[1.8rem] font-bold text-[#111318] leading-none">500+</div>
                <div className="text-[0.75rem] text-[#888] mt-0.5">Happy customers</div>
              </div>
              {/* Floating tag */}
              <div className="absolute -top-4 -right-4 bg-[#C8102E] text-white rounded-xl px-4 py-2 shadow-[0_8px_25px_rgba(200,16,46,0.3)]">
                <div className="text-[0.72rem] font-bold tracking-wide uppercase">Est. 2022</div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-[#111318] py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="max-w-[1100px] mx-auto">
          <RevealSection className="text-center mb-14">
            <p className="text-[0.72rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-3">What Drives Us</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-white">Our Core Values</h2>
          </RevealSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <RevealSection key={v.title} delay={i * 80}>
                <div className={`group relative bg-white/[0.04] backdrop-blur border border-white/10 ${v.border} rounded-2xl p-6 h-full transition-all duration-400 hover:-translate-y-1 hover:bg-white/[0.07] hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] cursor-default`}>
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${v.color} flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    {v.icon}
                  </div>
                  <h3 className="font-bold text-white text-[1rem] mb-2">{v.title}</h3>
                  <p className="text-white/45 text-[0.85rem] leading-[1.75]">{v.desc}</p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 px-6 bg-[#fafaf8] overflow-hidden max-w-[1100px] mx-auto w-full">
        <RevealSection className="text-center mb-16">
          <p className="text-[0.72rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-3">Our Journey</p>
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-[#111318]">The Road So Far</h2>
          <p className="text-[#888] mt-3 text-[0.95rem] max-w-sm mx-auto">From a small dream to Bangladesh&apos;s favourite jersey store.</p>
        </RevealSection>

        <div className="max-w-[800px] mx-auto">
          {timeline.map((t, i) => {
            const isEven = i % 2 === 0;
            return (
              <RevealSection key={t.year} delay={i * 100} className="relative flex items-center mb-8 last:mb-0">
                {/* Desktop Left Column */}
                <div className="hidden sm:flex flex-1 justify-end pr-8">
                  {isEven && (
                    <div className="group w-full max-w-[320px] bg-white rounded-2xl p-6 border border-[#eaebe8] shadow-[0_4px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
                      <div className="inline-flex items-center gap-2 bg-[#C8102E]/8 border border-[#C8102E]/20 rounded-full px-3 py-1 mb-3">
                        <span className="text-[0.7rem] font-black text-[#C8102E] tracking-widest">{t.year}</span>
                      </div>
                      <h3 className="font-bold text-[#111318] text-[1.05rem] mb-2">{t.title}</h3>
                      <p className="text-[#777] text-[0.88rem] leading-[1.75]">{t.desc}</p>
                    </div>
                  )}
                </div>

                {/* Desktop/Mobile Center Column */}
                <div className="flex flex-col items-center shrink-0 z-10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C8102E] to-[#ff3d5a] shadow-[0_4px_20px_rgba(200,16,46,0.35)] flex items-center justify-center border-4 border-white group">
                    <span className="text-white text-[0.7rem] font-black">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  {i < timeline.length - 1 && (
                    <div className="w-[2px] h-16 bg-gradient-to-b from-[#C8102E]/40 to-[#eaebe8] mt-1" />
                  )}
                </div>

                {/* Desktop Right Column */}
                <div className="hidden sm:flex flex-1 justify-start pl-8">
                  {!isEven && (
                    <div className="group w-full max-w-[320px] bg-white rounded-2xl p-6 border border-[#eaebe8] shadow-[0_4px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
                      <div className="inline-flex items-center gap-2 bg-[#C8102E]/8 border border-[#C8102E]/20 rounded-full px-3 py-1 mb-3">
                        <span className="text-[0.7rem] font-black text-[#C8102E] tracking-widest">{t.year}</span>
                      </div>
                      <h3 className="font-bold text-[#111318] text-[1.05rem] mb-2">{t.title}</h3>
                      <p className="text-[#777] text-[0.88rem] leading-[1.75]">{t.desc}</p>
                    </div>
                  )}
                </div>

                {/* Mobile layout - stacked */}
                <div className="sm:hidden flex-1 ml-5">
                  <div className="bg-white rounded-2xl p-5 border border-[#eaebe8] shadow-[0_4px_20px_rgba(0,0,0,0.05)]">
                    <div className="inline-flex items-center gap-2 bg-[#C8102E]/8 border border-[#C8102E]/20 rounded-full px-3 py-1 mb-3">
                      <span className="text-[0.7rem] font-black text-[#C8102E] tracking-widest">{t.year}</span>
                    </div>
                    <h3 className="font-bold text-[#111318] text-[1rem] mb-1.5">{t.title}</h3>
                    <p className="text-[#777] text-[0.85rem] leading-[1.7]">{t.desc}</p>
                  </div>
                </div>
              </RevealSection>
            );
          })}
        </div>
      </section>

      {/* ── Founder ── */}
      <section className="bg-gradient-to-b from-[#fafaf8] to-white py-20 px-6">
        <RevealSection className="max-w-[700px] mx-auto text-center">
          <p className="text-[0.72rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-3">The Founder</p>
          <h2 className="font-display text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold text-[#111318] mb-12">The Man Behind the Brand</h2>

          <div className="relative inline-block mb-6">
            <div className="w-36 h-36 rounded-full overflow-hidden mx-auto ring-4 ring-[#C8102E]/20 shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80"
                alt="MD. Tayful Islam"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#C8102E] text-white text-[0.65rem] font-bold px-3 py-1 rounded-full tracking-wide uppercase">Founder & CEO</span>
          </div>

          <h3 className="font-display text-[1.6rem] font-bold text-[#111318] mt-4 mb-1">MD. Tayful Islam</h3>
          <p className="text-[#888] text-[0.85rem] mb-6">Bangladesh · Football Enthusiast · Entrepreneur</p>
          <p className="text-[#555] leading-[1.85] text-[1rem] max-w-lg mx-auto">
            &ldquo;I started Encore Style because I believe every fan deserves to feel the pride of wearing their team's colours. Football unites us — our jerseys carry that spirit.&rdquo;
          </p>
        </RevealSection>
      </section>

      {/* ── CTA Strip ── */}
      <section className="relative bg-[#111318] py-20 px-6 overflow-hidden text-center">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1400&q=80')` }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#C8102E]/15 blur-[100px] rounded-full" />

        <RevealSection className="relative z-10 max-w-xl mx-auto">
          <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-white mb-4">Ready to Represent?</h2>
          <p className="text-white/55 text-[1rem] mb-8 leading-relaxed">Browse our full collection of authentic football jerseys and show the world which side you're on.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/shop" className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#a00c24] text-white px-8 py-4 rounded-full font-bold tracking-wide transition-all shadow-[0_8px_25px_rgba(200,16,46,0.4)] hover:-translate-y-0.5">
              Shop All Jerseys
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
            <a href="mailto:encorestyle69@gmail.com" className="inline-flex items-center gap-2 border border-white/20 hover:border-white/50 text-white/80 hover:text-white px-8 py-4 rounded-full font-bold tracking-wide transition-all">
              Email Us
            </a>
          </div>
        </RevealSection>
      </section>

      {/* Reveal animation styles */}
      <style jsx global>{`
        .reveal-section {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .reveal-section.revealed {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-left {
          opacity: 0;
          transform: translateX(-40px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .reveal-left.revealed {
          opacity: 1;
          transform: translateX(0);
        }
        .reveal-right {
          opacity: 0;
          transform: translateX(40px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .reveal-right.revealed {
          opacity: 1;
          transform: translateX(0);
        }
      `}</style>
    </div>
  );
}
