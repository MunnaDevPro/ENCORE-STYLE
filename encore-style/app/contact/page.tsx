'use client';
import { useState } from 'react';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setSent(true);
  };

  const contacts = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      label: 'Email',
      value: 'encorestyle69@gmail.com',
      href: 'mailto:encorestyle69@gmail.com',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.15 1.2 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.18 7.88a16 16 0 006.06 6.06l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
        </svg>
      ),
      label: 'Phone',
      value: '+880 1234 567890',
      href: 'tel:+8801234567890',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
          <circle cx="12" cy="10" r="3"/>
        </svg>
      ),
      label: 'Location',
      value: 'Dhaka, Bangladesh',
      href: '#',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0c0c0e] py-20 px-6 text-center">
        <p className="text-[0.7rem] font-bold tracking-[0.22em] uppercase text-[#C8102E] mb-3">Reach Out</p>
        <h1 className="font-display text-[clamp(2rem,4.5vw,3.2rem)] font-bold text-white mb-3">Contact Us</h1>
        <p className="text-white/45 text-[0.95rem]">We&apos;d love to hear from you. Reach out anytime!</p>
      </section>

      {/* Body */}
      <section className="max-w-[960px] mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Info */}
          <div>
            <h2 className="font-display text-[1.6rem] font-semibold text-[#111318] mb-6">Get in Touch</h2>
            <div className="space-y-5">
              {contacts.map(c => (
                <a key={c.label} href={c.href} className="flex items-start gap-4 group">
                  <div className="shrink-0 w-11 h-11 rounded-xl bg-[#C8102E]/08 border border-[#C8102E]/15 flex items-center justify-center text-[#C8102E] group-hover:bg-[#C8102E] group-hover:text-white transition-all duration-200">
                    {c.icon}
                  </div>
                  <div>
                    <div className="text-[0.72rem] font-bold tracking-[0.1em] uppercase text-[#999] mb-0.5">{c.label}</div>
                    <div className="text-[0.92rem] font-medium text-[#333] group-hover:text-[#C8102E] transition-colors">{c.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Hours */}
            <div className="mt-8 bg-[#fafaf8] border border-[#eaebe8] rounded-2xl p-5">
              <h3 className="font-semibold text-[#111318] mb-3 text-[0.9rem]">Business Hours</h3>
              <div className="space-y-1.5 text-[0.83rem]">
                <div className="flex justify-between text-[#555]">
                  <span>Saturday – Thursday</span><span className="font-medium text-[#333]">10:00 AM – 9:00 PM</span>
                </div>
                <div className="flex justify-between text-[#555]">
                  <span>Friday</span><span className="font-medium text-[#333]">2:00 PM – 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white border border-[#eaebe8] rounded-2xl p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-8">
                <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 className="font-display text-[1.6rem] font-semibold text-[#111318]">Message Sent!</h3>
                <p className="text-[#666] text-[0.88rem]">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <h2 className="font-display text-[1.4rem] font-semibold text-[#111318] mb-5">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {[
                    { id: 'name',    label: 'Your Name',    type: 'text',  placeholder: 'Tayful Islam' },
                    { id: 'email',   label: 'Email Address',type: 'email', placeholder: 'hello@example.com' },
                  ].map(f => (
                    <div key={f.id}>
                      <label htmlFor={f.id} className="block text-[0.75rem] font-semibold text-[#4a5060] uppercase tracking-[0.05em] mb-1.5">{f.label}</label>
                      <input
                        id={f.id}
                        type={f.type}
                        required
                        placeholder={f.placeholder}
                        className="w-full px-3.5 py-2.5 text-[0.9rem] border border-[#e5e5e3] rounded-lg outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#ccc]"
                      />
                    </div>
                  ))}
                  <div>
                    <label htmlFor="msg" className="block text-[0.75rem] font-semibold text-[#4a5060] uppercase tracking-[0.05em] mb-1.5">Message</label>
                    <textarea
                      id="msg"
                      required
                      rows={4}
                      placeholder="Tell us how we can help…"
                      className="w-full px-3.5 py-2.5 text-[0.9rem] border border-[#e5e5e3] rounded-lg outline-none focus:border-[#C8102E] focus:ring-2 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#ccc] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-[#C8102E] hover:bg-[#a00c24] disabled:opacity-80 text-white font-semibold text-[0.88rem] tracking-wide py-3 rounded-lg transition-all duration-200 shadow-[0_4px_14px_rgba(200,16,46,0.28)]"
                  >
                    {loading ? (
                      <>
                        <svg className="spin" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
    </div>
  );
}
