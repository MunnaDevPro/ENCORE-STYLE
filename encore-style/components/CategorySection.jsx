export default function CategorySection() {
  const categories = [
    {
      label: 'Men',
      sub: 'T-Shirts, Jeans & More',
      image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80',
      href: '/shop?category=Men',
    },
    {
      label: 'Women',
      sub: 'Dresses, Tops & More',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
      href: '/shop?category=Women',
    },
    {
      label: 'Accessories',
      sub: 'Bags, Shoes & More',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80',
      href: '/shop?category=Accessories',
    },
  ];

  return (
    <>
      <style>{`
        .cat-section {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 1.5rem;
        }
        .cat-section-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .cat-overline {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: #E31E24;
          margin-bottom: 0.5rem;
        }
        .cat-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(1.6rem, 3.5vw, 2.4rem);
          font-weight: 700;
          color: #111;
          margin: 0;
        }
        .cat-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.2rem;
        }
        .cat-card {
          position: relative;
          border-radius: 10px;
          overflow: hidden;
          aspect-ratio: 3/4;
          cursor: pointer;
          text-decoration: none;
          display: block;
        }
        .cat-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .cat-card:hover img { transform: scale(1.06); }
        .cat-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 55%, transparent 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 1.5rem;
          transition: background 0.3s;
        }
        .cat-card:hover .cat-card-overlay {
          background: linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.2) 60%, transparent 100%);
        }
        .cat-card-label {
          font-family: 'Playfair Display', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          line-height: 1.1;
        }
        .cat-card-sub {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.7);
          margin-top: 3px;
          letter-spacing: 0.04em;
        }
        .cat-card-cta {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-top: 10px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #E31E24;
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.3s, transform 0.3s;
        }
        .cat-card:hover .cat-card-cta { opacity: 1; transform: translateY(0); }
        @media (max-width: 680px) {
          .cat-grid {
            grid-template-columns: 1fr 1fr;
          }
          .cat-card:nth-child(1) {
            grid-column: 1 / -1;
            aspect-ratio: 16/9;
          }
        }
        @media (max-width: 420px) {
          .cat-grid { grid-template-columns: 1fr; }
          .cat-card:nth-child(1) { aspect-ratio: 4/3; }
        }
      `}</style>
      <div className="cat-section">
        <div className="cat-section-header">
          <p className="cat-overline">Browse by Category</p>
          <h2 className="cat-title">Shop Your Style</h2>
        </div>
        <div className="cat-grid">
          {categories.map((cat) => (
            <a key={cat.label} href={cat.href} className="cat-card">
              <img src={cat.image} alt={cat.label} loading="lazy" />
              <div className="cat-card-overlay">
                <span className="cat-card-label">{cat.label}</span>
                <span className="cat-card-sub">{cat.sub}</span>
                <span className="cat-card-cta">
                  Shop Now
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}