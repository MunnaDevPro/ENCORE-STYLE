import productsData from '@/data/products.json';
import HeroSection from '@/components/HeroSection';
import ProductsSection from '@/components/ProductsSection';
import CategorySection from '@/components/CategorySection';
import TrustStrip from '@/components/TrustStrip';

export default function HomePage() {
  const featured = productsData.filter(p => p.featured);
  return (
    <>
      <style>{`
        .home-featured-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 1.5rem 5rem;
        }
        .home-section-overline {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #E31E24;
          margin-bottom: 0.5rem;
          text-align: center;
        }
        .home-section-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.6rem, 3.5vw, 2.4rem);
          font-weight: 700;
          color: #111;
          margin: 0 0 2.5rem;
          text-align: center;
        }
        .btn-outline-dark {
          display: inline-block;
          padding: 13px 36px;
          border: 2px solid #111;
          color: #111;
          font-weight: 700;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 4px;
          transition: background 0.2s, color 0.2s;
        }
        .btn-outline-dark:hover {
          background: #111;
          color: #fff;
        }
        .home-promo-banner {
          background: linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 100%);
          padding: 4rem 1.5rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .home-promo-glow {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(circle at 70% 50%, rgba(227,30,36,0.08) 0%, transparent 60%);
          pointer-events: none;
        }
        .home-promo-inner {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
        }
        .home-promo-overline {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #E31E24;
          margin-bottom: 0.8rem;
        }
        .home-promo-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.8rem, 4vw, 3rem);
          font-weight: 800;
          color: #fff;
          margin: 0 0 1rem;
          line-height: 1.15;
        }
        .home-promo-sub {
          color: rgba(255,255,255,0.6);
          font-size: 1rem;
          margin-bottom: 2rem;
          line-height: 1.6;
        }
        .btn-promo {
          display: inline-block;
          background: #E31E24;
          color: #fff;
          padding: 14px 36px;
          font-weight: 700;
          font-size: 0.88rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          border-radius: 4px;
          box-shadow: 0 4px 24px rgba(227,30,36,0.35);
          transition: transform 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .btn-promo:hover {
          background: #c0181d;
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(227,30,36,0.45);
        }
      `}</style>

      <HeroSection />
      <TrustStrip />
      <CategorySection />

      {/* Featured Products */}
      <section className="home-featured-section">
        <p className="home-section-overline">Handpicked For You</p>
        <h2 className="home-section-title">Featured Products</h2>
        <ProductsSection products={featured} />
        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <a href="/shop" className="btn-outline-dark">View All Products</a>
        </div>
      </section>

      {/* Promo Banner */}
      <div className="home-promo-banner">
        <div className="home-promo-glow" />
        <div className="home-promo-inner">
          <p className="home-promo-overline">Limited Time Offer</p>
          <h2 className="home-promo-title">
            Up to 30% Off <br />This Season
          </h2>
          <p className="home-promo-sub">
            Explore our curated sale collection — premium fashion at prices that make sense.
          </p>
          <a href="/shop" className="btn-promo">Shop Sale</a>
        </div>
      </div>
    </>
  );
}