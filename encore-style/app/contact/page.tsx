'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const contacts = [
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      label: 'Email Us',
      value: 'encorestyle69@gmail.com',
      sub: 'We reply within 24 hours',
      href: 'mailto:encorestyle69@gmail.com',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.15 1.2 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.18 7.88a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
        </svg>
      ),
      label: 'Call Us',
      value: '+880 1234 567890',
      sub: 'Sat-Thu from 10am to 9pm',
      href: 'tel:+8801234567890',
    },
    {
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Visit Us',
      value: 'Dhaka, Bangladesh',
      sub: 'Headquarters & Main Store',
      href: '#',
    },
  ];

  return (
    <div className="bg-[#fafaf8] min-h-screen pb-24">
      
      {/* ── Cinematic Hero ── */}
      <section className="relative h-[45vh] min-h-[400px] flex items-center justify-center bg-[#111318] overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1511886929837-354d827aae26?w=1600&q=80')` }}
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-transparent to-transparent opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#C8102E]/20 to-transparent opacity-40" />
        
        <div className="relative z-10 text-center px-6">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md anim-fade-up">
            <span className="w-2 h-2 rounded-full bg-[#C8102E] animate-pulse" />
            <span className="text-[0.7rem] font-bold tracking-[0.2em] uppercase text-white">Reach Out</span>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold text-white leading-tight mb-4 anim-fade-up" style={{ animationDelay: '0.1s' }}>
            Get in Touch
          </h1>
          <p className="text-white/60 text-[1.1rem] max-w-lg mx-auto anim-fade-up" style={{ animationDelay: '0.2s' }}>
            Have a question about a jersey, your order, or just want to talk football? We're here to help.
          </p>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="max-w-[1200px] mx-auto px-6 sm:px-10 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Left Column: Contact Info Cards */}
          <div className="lg:col-span-2 space-y-6">
            {contacts.map((c, i) => (
              <a 
                key={c.label} 
                href={c.href}
                className="group flex items-start gap-5 p-6 bg-white rounded-2xl border border-[#eaebe8] shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 anim-fade-up"
                style={{ animationDelay: `${0.3 + (i * 0.1)}s` }}
              >
                <div className="shrink-0 w-14 h-14 rounded-full bg-[#C8102E]/10 flex items-center justify-center text-[#C8102E] group-hover:bg-[#C8102E] group-hover:text-white transition-colors duration-300">
                  {c.icon}
                </div>
                <div>
                  <h3 className="font-bold text-[#111318] text-[1.1rem] mb-1 group-hover:text-[#C8102E] transition-colors">{c.label}</h3>
                  <p className="font-semibold text-[#555] text-[0.95rem] mb-1">{c.value}</p>
                  <p className="text-[#888] text-[0.8rem]">{c.sub}</p>
                </div>
              </a>
            ))}

            {/* Business Hours Card */}
            <div className="p-6 bg-[#111318] rounded-2xl border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.15)] text-white anim-fade-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-3 mb-5">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8102E" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <h3 className="font-bold text-[1.1rem]">Business Hours</h3>
              </div>
              <div className="space-y-3 text-[0.9rem]">
                <div className="flex justify-between border-b border-white/10 pb-3">
                  <span className="text-white/60">Saturday – Thursday</span>
                  <span className="font-semibold">10:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Friday</span>
                  <span className="font-semibold">2:00 PM – 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-8 sm:p-10 border border-[#eaebe8] shadow-[0_12px_40px_rgba(0,0,0,0.06)] anim-fade-up" style={{ animationDelay: '0.4s' }}>
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center mb-6 ring-8 ring-green-50/50">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 className="font-display text-[2.2rem] font-bold text-[#111318] mb-3">Message Sent!</h3>
                <p className="text-[#666] text-[1.05rem] max-w-sm mx-auto mb-8">
                  Thank you for reaching out. A member of our support team will get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setSent(false)}
                  className="bg-[#f5f5f3] hover:bg-[#eaebe8] text-[#333] font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display text-[2rem] font-bold text-[#111318] mb-2">Send us a Message</h2>
                <p className="text-[#666] text-[0.95rem] mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-[0.75rem] font-bold text-[#4a5060] uppercase tracking-[0.05em] mb-2">Full Name <span className="text-[#C8102E]">*</span></label>
                      <input
                        id="name" type="text" required
                        placeholder="e.g. Lionel Messi"
                        value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                        className="w-full px-4 py-3.5 text-[0.95rem] border border-[#e5e5e3] rounded-xl outline-none focus:border-[#C8102E] focus:ring-4 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#bbb] bg-[#fdfdfc] focus:bg-white"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-[0.75rem] font-bold text-[#4a5060] uppercase tracking-[0.05em] mb-2">Email Address <span className="text-[#C8102E]">*</span></label>
                      <input
                        id="email" type="email" required
                        placeholder="hello@example.com"
                        value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                        className="w-full px-4 py-3.5 text-[0.95rem] border border-[#e5e5e3] rounded-xl outline-none focus:border-[#C8102E] focus:ring-4 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#bbb] bg-[#fdfdfc] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-[0.75rem] font-bold text-[#4a5060] uppercase tracking-[0.05em] mb-2">Subject</label>
                    <input
                      id="subject" type="text"
                      placeholder="What is this regarding?"
                      value={form.subject} onChange={e => setForm({...form, subject: e.target.value})}
                      className="w-full px-4 py-3.5 text-[0.95rem] border border-[#e5e5e3] rounded-xl outline-none focus:border-[#C8102E] focus:ring-4 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#bbb] bg-[#fdfdfc] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-[0.75rem] font-bold text-[#4a5060] uppercase tracking-[0.05em] mb-2">Message <span className="text-[#C8102E]">*</span></label>
                    <textarea
                      id="message" required rows={5}
                      placeholder="Tell us how we can help you today..."
                      value={form.message} onChange={e => setForm({...form, message: e.target.value})}
                      className="w-full px-4 py-3.5 text-[0.95rem] border border-[#e5e5e3] rounded-xl outline-none focus:border-[#C8102E] focus:ring-4 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#bbb] resize-none bg-[#fdfdfc] focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-2 flex items-center justify-center gap-2 bg-[#111318] hover:bg-[#C8102E] disabled:bg-[#111318]/50 text-white font-bold text-[1rem] tracking-wide py-4 rounded-xl transition-all duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_28px_rgba(200,16,46,0.3)]"
                  >
                    {loading ? (
                      <>
                        <svg className="spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                        </svg>
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="22" y1="2" x2="11" y2="13"/>
                          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="max-w-[800px] mx-auto px-6 sm:px-10 mt-24">
        <div className="text-center mb-10">
          <h2 className="font-display text-[2rem] font-bold text-[#111318]">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {[
            { q: 'How long does delivery take?', a: 'Inside Dhaka, we provide same-day or next-day delivery. For outside Dhaka, it typically takes 3-5 business days.' },
            { q: 'Are your jerseys authentic?', a: 'Yes, all our jerseys are 100% authentic, high-quality kits sourced directly from verified manufacturers.' },
            { q: 'Can I return an item?', a: 'Absolutely! We offer a hassle-free 7-day return policy if the item is unworn and has original tags.' }
          ].map((faq, i) => (
            <div key={i} className="bg-white border border-[#eaebe8] rounded-2xl p-6 hover:shadow-md transition-shadow">
              <h3 className="font-bold text-[#111318] text-[1.05rem] mb-2">{faq.q}</h3>
              <p className="text-[#666] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
