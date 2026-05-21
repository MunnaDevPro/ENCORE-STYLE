'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Order, Customer } from '@/types';

type DeliveryType = 'inside' | 'outside';
type PaymentMethod = 'bkash' | 'nagad' | 'rocket' | 'card' | 'cod';

const DELIVERY_CHARGE = { inside: 60, outside: 120 };
const DELIVERY_LABEL = { inside: 'ঢাকার ভিতরে', outside: 'ঢাকার বাইরে' };
const PAYMENT_LABELS: Record<PaymentMethod, string> = { bkash: 'bKash', nagad: 'Nagad', rocket: 'Rocket', card: 'Visa/MasterCard', cod: 'Cash on Delivery' };

const PAYMENT_OPTIONS: { id: PaymentMethod; icon: string; label: string }[] = [
  { id: 'bkash', icon: '💳', label: 'bKash' },
  { id: 'nagad', icon: '📱', label: 'Nagad' },
  { id: 'rocket', icon: '🚀', label: 'Rocket' },
  { id: 'card', icon: '💳', label: 'Card' },
  { id: 'cod', icon: '💵', label: 'Cash on Delivery' },
];

export default function CheckoutModal() {
  const { cart, cartTotal, clearCart, closeCart, showToast } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [delivery, setDelivery] = useState<DeliveryType>('inside');
  const [payment, setPayment] = useState<PaymentMethod>('cod');
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '' });

  const deliveryCharge = DELIVERY_CHARGE[delivery];
  const grandTotal = cartTotal + deliveryCharge;

  const handleOpen = () => {
    if (cart.length === 0) { showToast('Cart is empty!', true); return; }
    setIsOpen(true);
  };

  const handleClose = () => setIsOpen(false);

  const handleChange = (key: string, value: string) => setForm(p => ({ ...p, [key]: value }));

  const handlePlaceOrder = () => {
    const { name, email, phone, address } = form;
    if (!name || !email || !phone || !address) { showToast('All fields are required', true); return; }
    if (!email.includes('@')) { showToast('Enter a valid email', true); return; }
    if (phone.length < 11) { showToast('Enter a valid phone number', true); return; }

    const orderNumber = 'ENC' + Date.now().toString().slice(-8);
    const newOrder: Order = {
      id: Date.now(),
      orderNumber,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      customerAddress: address,
      deliveryType: DELIVERY_LABEL[delivery],
      deliveryCharge,
      items: cart.map(i => ({ name: i.name, quantity: i.quantity, price: i.discountPrice ?? i.price })),
      subtotal: cartTotal,
      total: grandTotal,
      paymentMethod: PAYMENT_LABELS[payment],
      status: 'Pending',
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

    clearCart();
    closeCart();
    handleClose();
    setForm({ name: '', email: '', phone: '', address: '' });
    showToast(`✅ Order placed! ID: ${orderNumber} | Total: ৳${grandTotal}`);
  };

  return (
    <>
      <button className="btn-primary" style={{ width: '100%', marginTop: '0.6rem' }} onClick={handleOpen}>
        Proceed to Checkout →
      </button>

      <div className={`modal-overlay${isOpen ? ' show' : ''}`} onClick={handleClose} />

      <div className={`checkout-modal${isOpen ? ' show' : ''}`}>
        <div className="modal-header">
          <span>🧾 Complete Your Order</span>
          <button onClick={handleClose} style={{ background: 'none', border: 'none', color: 'white', fontSize: '1.2rem', cursor: 'pointer' }}>✕</button>
        </div>

        <div className="modal-body">
          {/* Customer Info */}
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name *</label>
              <input className="form-input" placeholder="e.g., Tayful Islam" value={form.name} onChange={e => handleChange('name', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Email *</label>
              <input className="form-input" type="email" placeholder="hello@example.com" value={form.email} onChange={e => handleChange('email', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Phone *</label>
              <input className="form-input" type="tel" placeholder="01XXXXXXXXX" value={form.phone} onChange={e => handleChange('phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Address *</label>
              <textarea className="form-input" rows={2} placeholder="House, Road, District" value={form.address} onChange={e => handleChange('address', e.target.value)} style={{ resize: 'none' }} />
            </div>
          </div>

          {/* Delivery */}
          <span className="section-label">Delivery Location</span>
          <div className="delivery-options">
            {(['inside', 'outside'] as DeliveryType[]).map(type => (
              <div key={type} className={`delivery-card${delivery === type ? ' selected' : ''}`} onClick={() => setDelivery(type)}>
                <input type="radio" name="delivery" readOnly checked={delivery === type} style={{ accentColor: '#E31E24' }} />
                <div>
                  <strong>{type === 'inside' ? 'ঢাকার ভিতরে' : 'ঢাকার বাইরে'}</strong>
                  <small>{type === 'inside' ? 'Dhaka City & District' : 'All Other Districts'}</small>
                </div>
                <span className="delivery-price">৳{DELIVERY_CHARGE[type]}</span>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <h4 style={{ marginBottom: '0.7rem', fontSize: '0.95rem' }}>Order Summary</h4>
            {cart.map((item, i) => (
              <div key={i} className="order-summary-row">
                <span>{item.name} ×{item.quantity}</span>
                <span>৳{(item.discountPrice ?? item.price) * item.quantity}</span>
              </div>
            ))}
            <div className="order-summary hr" style={{ borderTop: '1px solid #e2e8f0', margin: '8px 0' }} />
            <div className="order-summary-row"><span>Subtotal</span><span>৳{cartTotal}</span></div>
            <div className="order-summary-row"><span>Delivery ({DELIVERY_LABEL[delivery]})</span><span>৳{deliveryCharge}</span></div>
            <div style={{ borderTop: '1.5px solid #E31E24', margin: '8px 0' }} />
            <div className="order-summary-total"><span>Grand Total</span><span style={{ color: '#E31E24' }}>৳{grandTotal}</span></div>
          </div>

          {/* Payment */}
          <span className="section-label">Payment Method</span>
          <div className="payment-options">
            {PAYMENT_OPTIONS.map(p => (
              <div key={p.id} className={`payment-card${payment === p.id ? ' selected' : ''}`} onClick={() => setPayment(p.id)}>
                <span className="payment-icon">{p.icon}</span>
                <span>{p.label}</span>
              </div>
            ))}
          </div>

          <button className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }} onClick={handlePlaceOrder}>
            ✅ Confirm Order
          </button>
        </div>
      </div>
    </>
  );
}
