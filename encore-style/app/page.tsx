import productsData from '@/data/products.json';
import HeroSection from '@/components/HeroSection';
import ProductsSection from '@/components/ProductsSection';
import CategorySection from '@/components/CategorySection';
import TrustStrip from '@/components/TrustStrip';
import Link from 'next/link';

export default function HomePage() {
  const featured = (productsData as any[]).filter(p => p.featured);
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <CategorySection />

      {/* Featured Products */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 py-16">
        <div className="text-center mb-10">
          <p className="text-[0.7rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-2">Handpicked For You</p>
          <h2 className="font-display text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold text-[#111318]">Featured Products</h2>
        </div>
        <ProductsSection products={featured as any} />
        <div className="text-center mt-10">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border-2 border-[#111318] text-[#111318] hover:bg-[#111318] hover:text-white text-[0.82rem] font-bold tracking-[0.1em] uppercase px-8 py-3 rounded transition-all duration-200"
          >
            View All Products
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 7h12M7 1l6 6-6 6"/>
            </svg>
          </Link>
        </div>
      </section>

      {/* Promo Banner */}
      <div className="relative bg-[#0a0a0a] py-20 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(200,16,46,0.1)_0%,transparent_65%)] pointer-events-none" />
        <div className="relative z-10 max-w-[560px] mx-auto">
          <p className="text-[0.7rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-3">Limited Time Offer</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-bold text-white mb-4 leading-tight">
            Up to 30% Off<br />This Season
          </h2>
          <p className="text-white/50 text-[0.95rem] leading-relaxed mb-8">
            Explore our curated sale collection — premium fashion at prices that make sense.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#a00c24] text-white text-[0.85rem] font-semibold tracking-[0.07em] uppercase px-8 py-3.5 rounded transition-all duration-200 shadow-[0_4px_20px_rgba(200,16,46,0.35)] hover:shadow-[0_8px_28px_rgba(200,16,46,0.45)] hover:-translate-y-0.5"
          >
            Shop Sale
          </Link>
        </div>
      </div>
    </>
  );
}
