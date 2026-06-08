export default function TrustStrip() {
  const items = [
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>
        </svg>
      ),
      title: 'Fast Delivery',
      sub: 'Dhaka & nationwide',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
      ),
      title: 'Secure Payment',
      sub: 'bKash, Nagad & COD',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
        </svg>
      ),
      title: 'Easy Returns',
      sub: '7-day return policy',
    },
    {
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
        </svg>
      ),
      title: '24/7 Support',
      sub: 'Always here to help',
    },
  ];

  return (
    <div className="bg-[#111] border-y border-white/[0.06]">
      <div className="max-w-[1200px] mx-auto px-5 py-6 grid grid-cols-2 md:grid-cols-4 gap-2">
        {items.map(item => (
          <div key={item.title} className="flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/[0.04] transition-colors">
            <div className="shrink-0 w-10 h-10 rounded-lg bg-[#C8102E]/12 flex items-center justify-center text-[#C8102E]">
              {item.icon}
            </div>
            <div>
              <div className="text-[0.85rem] font-semibold text-white/90">{item.title}</div>
              <div className="text-[0.72rem] text-white/40 mt-0.5">{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
