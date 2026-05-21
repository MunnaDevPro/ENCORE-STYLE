'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  return (
    <>
      <style>{`
        .hero-wrapper {
          position: relative;
          min-height: 92vh;
          display: flex;
          align-items: center;
          overflow: hidden;
          background: #0a0a0a;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          background-image: url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80');
          background-size: cover;
          background-position: center 30%;
          opacity: 0.45;
          transform: scale(1.04);
          transition: transform 8s ease-out;
        }
        .hero-bg.loaded { transform: scale(1); }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            rgba(0,0,0,0.85) 0%,
            rgba(0,0,0,0.4) 60%,
            rgba(227,30,36,0.12) 100%
          );
        }
        .hero-inner {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          margin: 0 auto;
          padding: 6rem 2rem 4rem;
          width: 100%;
        }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(227,30,36,0.15);
          border: 1px solid rgba(227,30,36,0.4);
          color: #E31E24;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 6px 16px;
          border-radius: 100px;
          margin-bottom: 1.8rem;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s;
        }
        .hero-badge.loaded { opacity: 1; transform: translateY(0); }
        .hero-badge-dot {
          width: 6px; height: 6px;
          background: #E31E24;
          border-radius: 50%;
          animation: pulse-dot 1.6s infinite;
        }
        @keyframes pulse-dot {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:0.5; transform:scale(0.7); }
        }
        .hero-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: clamp(2.8rem, 7vw, 5.5rem);
          font-weight: 800;
          color: #fff;
          line-height: 1.08;
          letter-spacing: -0.02em;
          margin: 0 0 1.4rem;
          max-width: 700px;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s ease 0.25s, transform 0.7s ease 0.25s;
        }
        .hero-title.loaded { opacity: 1; transform: translateY(0); }
        .hero-title-accent {
          color: #E31E24;
          display: block;
        }
        .hero-subtitle {
          font-size: clamp(1rem, 2vw, 1.18rem);
          color: rgba(255,255,255,0.72);
          max-width: 480px;
          line-height: 1.7;
          margin: 0 0 2.4rem;
          font-weight: 400;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease 0.4s, transform 0.6s ease 0.4s;
        }
        .hero-subtitle.loaded { opacity: 1; transform: translateY(0); }
        .hero-cta-row {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          flex-wrap: wrap;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease 0.55s, transform 0.6s ease 0.55s;
        }
        .hero-cta-row.loaded { opacity: 1; transform: translateY(0); }
        .btn-hero-primary {
          background: #E31E24;
          color: #fff;
          border: none;
          padding: 14px 34px;
          font-size: 0.92rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          border-radius: 4px;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 24px rgba(227,30,36,0.35);
        }
        .btn-hero-primary:hover {
          background: #c0181d;
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(227,30,36,0.45);
        }
        .btn-hero-ghost {
          color: rgba(255,255,255,0.88);
          border: 1px solid rgba(255,255,255,0.3);
          padding: 13px 28px;
          font-size: 0.88rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          border-radius: 4px;
          cursor: pointer;
          text-decoration: none;
          display: inline-block;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
          background: transparent;
        }
        .btn-hero-ghost:hover {
          border-color: rgba(255,255,255,0.7);
          color: #fff;
          background: rgba(255,255,255,0.06);
        }
        .hero-stats {
          display: flex;
          gap: 2.5rem;
          margin-top: 4rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.1);
          flex-wrap: wrap;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease 0.7s, transform 0.6s ease 0.7s;
        }
        .hero-stats.loaded { opacity: 1; transform: translateY(0); }
        .hero-stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 700;
          color: #fff;
          line-height: 1;
        }
        .hero-stat-label {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.5);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-top: 4px;
        }
        @media (max-width: 600px) {
          .hero-inner { padding: 5rem 1.2rem 3rem; }
          .hero-stats { gap: 1.5rem; margin-top: 2.5rem; }
          .hero-stat-num { font-size: 1.4rem; }
        }
      `}</style>
      <div className="hero-wrapper">
        <div className={`hero-bg${loaded ? ' loaded' : ''}`} />
        <div className="hero-overlay" />
        <div className="hero-inner">
          <div className={`hero-badge${loaded ? ' loaded' : ''}`}>
            <span className="hero-badge-dot" />
            New Collection 2025
          </div>
          <h1 className={`hero-title${loaded ? ' loaded' : ''}`}>
            Define Your
            <span className="hero-title-accent">Signature Style</span>
          </h1>
          <p className={`hero-subtitle${loaded ? ' loaded' : ''}`}>
            Premium fashion for the modern generation — curated collections that speak before you do.
          </p>
          <div className={`hero-cta-row${loaded ? ' loaded' : ''}`}>
            <Link href="/shop" className="btn-hero-primary">Shop Collection</Link>
            <Link href="/about" className="btn-hero-ghost">Our Story</Link>
          </div>
          <div className={`hero-stats${loaded ? ' loaded' : ''}`}>
            <div>
              <div className="hero-stat-num">500+</div>
              <div className="hero-stat-label">Products</div>
            </div>
            <div>
              <div className="hero-stat-num">10K+</div>
              <div className="hero-stat-label">Happy Customers</div>
            </div>
            <div>
              <div className="hero-stat-num">100%</div>
              <div className="hero-stat-label">Premium Quality</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}