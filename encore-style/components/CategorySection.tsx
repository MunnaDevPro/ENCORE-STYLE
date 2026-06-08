const CATEGORIES = [
  {
    label: 'Men',
    sub: 'T-Shirts, Jeans & More',
    image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=700&q=80',
    href: '/shop?category=Men',
  },
  {
    label: 'Women',
    sub: 'Dresses, Tops & More',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=80',
    href: '/shop?category=Women',
  },
  {
    label: 'Accessories',
    sub: 'Bags, Shoes & More',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80',
    href: '/shop?category=Accessories',
  },
];

export default function CategorySection() {
  return (
    <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16">
      <div className="text-center mb-10">
        <p className="text-[0.7rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-2">Browse by Category</p>
        <h2 className="font-display text-[clamp(1.7rem,3.5vw,2.5rem)] font-semibold text-[#111318]">Shop Your Style</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {CATEGORIES.map((cat, i) => (
          <a
            key={cat.label}
            href={cat.href}
            className="group relative overflow-hidden rounded-xl block"
            style={{ aspectRatio: '3/4' }}
          >
            {/* Image */}
            <img
              src={cat.image}
              alt={cat.label}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              loading="lazy"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 group-hover:via-black/40 transition-all duration-500" />
            {/* Text */}
            <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-500 group-hover:-translate-y-2">
              <div className="font-display text-[1.8rem] font-bold text-white leading-none">{cat.label}</div>
              <div className="text-[0.8rem] text-white/70 mt-1.5 transition-colors duration-300 group-hover:text-white">{cat.sub}</div>
              <div className="flex items-center gap-1.5 mt-4 text-[0.72rem] font-bold tracking-[0.1em] uppercase text-[#C8102E] opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-75">
                Shop Now
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 6h10M6 1l5 5-5 5"/>
                </svg>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}