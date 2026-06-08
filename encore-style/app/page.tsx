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

      {/* ── Professional Offer Banner ── */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 pb-20">
        <div className="relative rounded-3xl overflow-hidden bg-[#111318] shadow-[0_20px_60px_rgba(0,0,0,0.15)] flex flex-col md:flex-row items-center border border-white/5">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C8102E]/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/10 blur-[100px] rounded-full pointer-events-none" />

          {/* Left Content */}
          <div className="flex-1 p-8 md:p-10 lg:p-12 relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-[#C8102E]/15 border border-[#C8102E]/30 rounded-full px-4 py-1.5 mb-4 anim-fade-up">
              <span className="w-2 h-2 rounded-full bg-[#C8102E] animate-pulse" />
              <span className="text-[0.65rem] font-black tracking-[0.2em] uppercase text-[#C8102E]">Limited Time Offer</span>
            </div>
            
            <h2 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-white leading-[1.1] mb-4 anim-fade-up" style={{ animationDelay: '0.1s' }}>
              Flash Sale
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#C8102E] to-orange-400">
                Flat 30% Off
              </span>
            </h2>
            
            <p className="text-white/60 text-[0.95rem] leading-relaxed mb-6 max-w-md mx-auto md:mx-0 anim-fade-up" style={{ animationDelay: '0.2s' }}>
              Gear up for the season! Get massive discounts on premium national and club football jerseys. Stock is limited.
            </p>

            {/* Simulated Countdown */}
            <div className="flex items-center justify-center md:justify-start gap-3 mb-8 anim-fade-up" style={{ animationDelay: '0.3s' }}>
              {[
                { label: 'Days', val: '03' },
                { label: 'Hours', val: '14' },
                { label: 'Mins', val: '45' },
                { label: 'Secs', val: '22' }
              ].map((time, idx) => (
                <div key={idx} className="flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white font-display text-xl font-bold shadow-inner">
                    {time.val}
                  </div>
                  <span className="text-[0.6rem] text-white/50 uppercase tracking-widest mt-1.5 font-bold">{time.label}</span>
                </div>
              ))}
            </div>

            <div className="anim-fade-up" style={{ animationDelay: '0.4s' }}>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 bg-[#C8102E] hover:bg-[#a00c24] text-white px-8 py-3.5 rounded-full font-bold tracking-wide transition-all shadow-[0_8px_25px_rgba(200,16,46,0.4)] hover:shadow-[0_12px_35px_rgba(200,16,46,0.5)] hover:-translate-y-1"
              >
                Claim Offer Now
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex-1 relative w-full min-h-[300px] md:min-h-full self-stretch hidden sm:block">
            <div className="absolute inset-0 bg-gradient-to-r from-[#111318] to-transparent z-10 hidden md:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111318] to-transparent z-10 md:hidden" />
            <img 
              src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800&q=80" 
              alt="Promo Banner Offer" 
              className="absolute inset-0 w-full h-full object-cover object-right scale-105 hover:scale-110 transition-transform duration-[20s]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
