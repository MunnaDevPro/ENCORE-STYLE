export default function TrustStrip() {
  const items = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      ),
      title: 'Fast Delivery',
      sub: 'Dhaka & nationwide',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'Secure Payment',
      sub: 'Bkash, Nagad & COD',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
        </svg>
      ),
      title: 'Easy Returns',
      sub: '7-day return policy',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
        </svg>
      ),
      title: '24/7 Support',
      sub: 'Always here to help',
    },
  ];

  return (
    <>
      <style>{`
        .trust-strip {
          background: #111;
          border-top: 1px solid #1f1f1f;
          border-bottom: 1px solid #1f1f1f;
          padding: 2rem 1.5rem;
        }
        .trust-strip-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }
        .trust-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0.8rem 1rem;
          border-radius: 8px;
          transition: background 0.2s;
        }
        .trust-item:hover { background: rgba(255,255,255,0.04); }
        .trust-icon {
          flex-shrink: 0;
          width: 40px; height: 40px;
          background: rgba(227,30,36,0.12);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #E31E24;
        }
        .trust-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: #f0f0f0;
          margin-bottom: 2px;
        }
        .trust-sub {
          font-size: 0.74rem;
          color: rgba(255,255,255,0.45);
        }
        @media (max-width: 768px) {
          .trust-strip-inner { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 400px) {
          .trust-strip-inner { grid-template-columns: 1fr; }
        }
      `}</style>
      <div className="trust-strip">
        <div className="trust-strip-inner">
          {items.map((item) => (
            <div key={item.title} className="trust-item">
              <div className="trust-icon">{item.icon}</div>
              <div>
                <div className="trust-title">{item.title}</div>
                <div className="trust-sub">{item.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}