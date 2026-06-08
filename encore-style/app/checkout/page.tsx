'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { Order, Customer } from '@/types';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

type DeliveryType = 'inside' | 'outside';
type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'card' | 'cod';

const DELIVERY_CHARGE = { inside: 60, outside: 120 };
const DELIVERY_LABEL  = { inside: 'ঢাকার ভিতরে', outside: 'ঢাকার বাইরে' };
const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  bkash: 'bKash', nagad: 'Nagad', rocket: 'Rocket', card: 'Visa/MasterCard', cod: 'Cash on Delivery',
};

/* ── SVG Payment Icons ── */
const BkashIcon = () => (
  <svg viewBox="0 0 60 60" fill="none" className="w-8 h-8">
    <rect width="60" height="60" rx="12" fill="#E2136E"/>
    <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="sans-serif">bKash</text>
  </svg>
);
const NagadIcon = () => (
  <svg viewBox="0 0 60 60" fill="none" className="w-8 h-8">
    <rect width="60" height="60" rx="12" fill="#F5821F"/>
    <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="9.5" fontWeight="bold" fontFamily="sans-serif">Nagad</text>
  </svg>
);
const RocketIcon = () => (
  <svg viewBox="0 0 60 60" fill="none" className="w-8 h-8">
    <rect width="60" height="60" rx="12" fill="#8B1FA8"/>
    <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="8.5" fontWeight="bold" fontFamily="sans-serif">Rocket</text>
  </svg>
);
const CardIcon = () => (
  <svg viewBox="0 0 60 60" fill="none" className="w-8 h-8">
    <rect width="60" height="60" rx="12" fill="#1A1F36"/>
    <rect x="10" y="18" width="40" height="24" rx="4" fill="#2D3561"/>
    <rect x="10" y="26" width="40" height="8" fill="#3D4880"/>
    <rect x="14" y="33" width="14" height="4" rx="2" fill="#fff" fillOpacity=".7"/>
    <circle cx="42" cy="35" r="4" fill="#EB001B" fillOpacity=".9"/>
    <circle cx="47" cy="35" r="4" fill="#F79E1B" fillOpacity=".9"/>
  </svg>
);
const CodIcon = () => (
  <svg viewBox="0 0 60 60" fill="none" className="w-8 h-8">
    <rect width="60" height="60" rx="12" fill="#16A34A"/>
    <rect x="13" y="19" width="34" height="22" rx="4" fill="#15803D"/>
    <circle cx="30" cy="30" r="7" fill="none" stroke="#86EFAC" strokeWidth="2"/>
    <text x="50%" y="57%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold" fontFamily="sans-serif">৳</text>
  </svg>
);

const PAYMENT_OPTIONS: { id: PaymentMethod; Icon: React.FC; label: string; sub: string }[] = [
  { id: 'bkash',  Icon: BkashIcon,  label: 'bKash',  sub: 'Mobile banking' },
  { id: 'nagad',  Icon: NagadIcon,  label: 'Nagad',  sub: 'Mobile banking' },
  { id: 'rocket', Icon: RocketIcon, label: 'Rocket', sub: 'Mobile banking' },
  { id: 'card',   Icon: CardIcon,   label: 'Card',   sub: 'Visa / MasterCard' },
  { id: 'cod',    Icon: CodIcon,    label: 'Cash',   sub: 'On delivery' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart, showToast } = useCart();
  const [mounted, setMounted] = useState(false);
  
  const [delivery, setDelivery] = useState<DeliveryType>('inside');
  const [payment,  setPayment]  = useState<PaymentMethod>('cod');
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [orderNum, setOrderNum] = useState('');

  const deliveryCharge = DELIVERY_CHARGE[delivery];
  const grandTotal = cartTotal + deliveryCharge;

  useEffect(() => {
    setMounted(true);
    if (cart.length === 0 && !success) {
      router.push('/shop');
    }
  }, [cart.length, router, success]);

  const handleChange = (key: string, value: string) => setForm(p => ({ ...p, [key]: value }));

  const handlePlaceOrder = async () => {
    const { name, email, phone, address } = form;
    if (!name.trim() || !email.trim() || !phone.trim() || !address.trim()) { showToast('All fields are required', true); return; }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { showToast('Enter a valid email address', true); return; }
    
    const phoneRegex = /^01[3-9]\d{8}$/;
    if (!phoneRegex.test(phone)) { showToast('Enter a valid 11-digit BD phone number', true); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 1500)); // simulate processing

    const orderNumber = 'ENC' + Date.now().toString().slice(-8);
    setOrderNum(orderNumber);
    
    const newOrder: Order = {
      id: Date.now(), orderNumber,
      customerName: name, customerEmail: email, customerPhone: phone, customerAddress: address,
      deliveryType: DELIVERY_LABEL[delivery], deliveryCharge,
      items: cart.map(i => ({ name: i.name, quantity: i.quantity, price: i.discountPrice ?? i.price })),
      subtotal: cartTotal, total: grandTotal,
      paymentMethod: PAYMENT_LABELS[payment], status: 'Pending',
      date: new Date().toLocaleString('en-BD'),
    };

    const orders: Order[] = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.unshift(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));

    const customers: Customer[] = JSON.parse(localStorage.getItem('customers') || '[]');
    const existing = customers.find(c => c.email === email);
    if (existing) { existing.orders += 1; existing.totalSpent += grandTotal; }
    else customers.push({ name, email, phone, address, orders: 1, totalSpent: grandTotal, joinedDate: newOrder.date });
    localStorage.setItem('customers', JSON.stringify(customers));

    setLoading(false);
    setSuccess(true);
    clearCart();
    window.scrollTo(0, 0);
  };

  if (!mounted) return null;

  if (success) {
    return (
      <section className="min-h-[80vh] flex items-center justify-center bg-[#fafaf8] px-6 py-20">
        <div className="max-w-md w-full bg-white rounded-3xl p-10 text-center shadow-[0_20px_60px_rgba(0,0,0,0.06)] border border-[#eaebe8] anim-fade-up">
          <div className="w-24 h-24 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <h2 className="font-display text-[2.5rem] font-bold text-[#111318] mb-2">Order Placed!</h2>
          <p className="text-[#666] text-[1.05rem] leading-relaxed mb-8">
            Thank you for your purchase. Your order <strong className="text-[#111318]">#{orderNum}</strong> has been successfully placed. We will contact you shortly to confirm the delivery.
          </p>
          <Link href="/shop" className="inline-flex items-center justify-center bg-[#111318] hover:bg-[#C8102E] text-white px-8 py-3.5 rounded-full font-bold tracking-wide transition-all shadow-[0_4px_15px_rgba(0,0,0,0.1)] hover:shadow-[0_8px_25px_rgba(200,16,46,0.3)]">
            Continue Shopping
          </Link>
        </div>
      </section>
    );
  }

  if (cart.length === 0) return null;

  return (
    <section className="bg-[#fafaf8] min-h-screen pb-20">
      {/* Header */}
      <div className="bg-[#111318] py-12 px-6 text-center border-b border-white/10">
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] font-bold text-white mb-2 anim-fade-up">Checkout</h1>
        <p className="text-white/60 tracking-widest uppercase text-[0.75rem] font-bold anim-fade-up" style={{animationDelay: '0.1s'}}>Secure Payment</p>
      </div>

      <div className="max-w-[1100px] mx-auto px-5 sm:px-8 mt-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Left Column - Form */}
          <div className="flex-1 space-y-8 anim-fade-up" style={{animationDelay: '0.2s'}}>
            
            {/* Customer Info */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-[#eaebe8]">
              <h2 className="text-[1.1rem] font-bold text-[#111318] mb-5 flex items-center gap-2 border-b border-[#eaebe8] pb-4">
                <span className="w-6 h-6 rounded-full bg-[#111318] text-white flex items-center justify-center text-xs">1</span>
                Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'name',    label: 'Full Name',    type: 'text',  placeholder: 'e.g. Tayful Islam' },
                  { key: 'email',   label: 'Email Address',type: 'email', placeholder: 'hello@example.com' },
                  { key: 'phone',   label: 'Phone Number', type: 'tel',   placeholder: '01XXXXXXXXX' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-[0.75rem] font-semibold text-[#4a5060] uppercase tracking-[0.05em] mb-1.5">{f.label} <span className="text-[#C8102E]">*</span></label>
                    <input
                      type={f.type}
                      placeholder={f.placeholder}
                      value={form[f.key as keyof typeof form]}
                      onChange={e => handleChange(f.key, e.target.value)}
                      className="w-full px-4 py-3 text-[0.95rem] border border-[#e5e5e3] rounded-xl outline-none focus:border-[#C8102E] focus:ring-4 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#bbb] bg-[#fdfdfc] focus:bg-white"
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-[0.75rem] font-semibold text-[#4a5060] uppercase tracking-[0.05em] mb-1.5">Delivery Address <span className="text-[#C8102E]">*</span></label>
                  <textarea
                    rows={3}
                    placeholder="House, Road, Area, District"
                    value={form.address}
                    onChange={e => handleChange('address', e.target.value)}
                    className="w-full px-4 py-3 text-[0.95rem] border border-[#e5e5e3] rounded-xl outline-none focus:border-[#C8102E] focus:ring-4 focus:ring-[#C8102E]/10 transition-all placeholder:text-[#bbb] resize-none bg-[#fdfdfc] focus:bg-white"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Zone */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-[#eaebe8]">
              <h2 className="text-[1.1rem] font-bold text-[#111318] mb-5 flex items-center gap-2 border-b border-[#eaebe8] pb-4">
                <span className="w-6 h-6 rounded-full bg-[#111318] text-white flex items-center justify-center text-xs">2</span>
                Delivery Zone
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(['inside', 'outside'] as DeliveryType[]).map(type => (
                  <button
                    key={type}
                    onClick={() => setDelivery(type)}
                    className={`flex items-center gap-3 px-5 py-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      delivery === type
                        ? 'border-[#C8102E] bg-[#C8102E]/[0.04]'
                        : 'border-[#e5e5e3] hover:border-[#C8102E]/50 bg-white'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center transition-colors ${delivery === type ? 'border-[#C8102E]' : 'border-[#ccc]'}`}>
                      {delivery === type && <div className="w-2.5 h-2.5 rounded-full bg-[#C8102E]" />}
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-[0.95rem] text-[#111318]">
                        {type === 'inside' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে'}
                      </div>
                      <div className="text-[0.8rem] text-[#888] mt-0.5">
                        {type === 'inside' ? 'Dhaka City & District' : 'All Other Districts'}
                      </div>
                    </div>
                    <span className="font-bold text-[#C8102E] text-[1rem] shrink-0">৳{DELIVERY_CHARGE[type]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.03)] border border-[#eaebe8]">
              <h2 className="text-[1.1rem] font-bold text-[#111318] mb-5 flex items-center gap-2 border-b border-[#eaebe8] pb-4">
                <span className="w-6 h-6 rounded-full bg-[#111318] text-white flex items-center justify-center text-xs">3</span>
                Payment Method
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {PAYMENT_OPTIONS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => setPayment(p.id)}
                    className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                      payment === p.id
                        ? 'border-[#C8102E] bg-[#C8102E]/[0.04] shadow-[0_0_0_3px_rgba(200,16,46,0.08)]'
                        : 'border-[#e5e5e3] hover:border-[#C8102E]/40 bg-white'
                    }`}
                  >
                    <p.Icon />
                    <span className={`text-[0.75rem] font-bold tracking-wide mt-1 ${payment === p.id ? 'text-[#C8102E]' : 'text-[#666]'}`}>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:w-[380px] shrink-0 anim-fade-up" style={{animationDelay: '0.3s'}}>
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-[#eaebe8] sticky top-28">
              <h2 className="text-[1.1rem] font-bold text-[#111318] mb-5 border-b border-[#eaebe8] pb-4">Order Summary</h2>
              
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="relative w-16 h-20 rounded-lg overflow-hidden bg-[#f5f5f3] shrink-0 border border-[#eaebe8]">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                      <span className="absolute -top-1 -right-1 bg-black/70 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">{item.quantity}</span>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center">
                      <div className="font-semibold text-[0.88rem] text-[#111318] leading-tight mb-1 truncate">{item.name}</div>
                      <div className="text-[#C8102E] font-bold text-[0.9rem]">৳{item.discountPrice ?? item.price}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#e5e5e3] mt-5 pt-5 space-y-3">
                <div className="flex justify-between text-[0.9rem] text-[#666]">
                  <span>Subtotal</span><span className="font-medium text-[#111318]">৳{cartTotal}</span>
                </div>
                <div className="flex justify-between text-[0.9rem] text-[#666]">
                  <span>Delivery ({DELIVERY_LABEL[delivery]})</span><span className="font-medium text-[#111318]">৳{deliveryCharge}</span>
                </div>
                <div className="border-t border-[#C8102E]/20 mt-3 pt-3 flex justify-between font-bold text-[1.2rem] text-[#111318]">
                  <span>Total</span>
                  <span className="text-[#C8102E]">৳{grandTotal}</span>
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full mt-6 flex items-center justify-center gap-2.5 bg-[#C8102E] hover:bg-[#a00c24] disabled:bg-[#C8102E]/80 text-white font-bold text-[1rem] tracking-wide py-4 rounded-xl transition-all duration-300 shadow-[0_8px_20px_rgba(200,16,46,0.3)] hover:shadow-[0_12px_28px_rgba(200,16,46,0.4)]"
              >
                {loading ? (
                  <>
                    <svg className="spin" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                    Confirm Order — ৳{grandTotal}
                  </>
                )}
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
