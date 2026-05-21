'use client';

import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import CheckoutModal from './CheckoutModal';

export default function CartSidebar() {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQuantity, cartTotal } = useCart();

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay${isCartOpen ? ' show' : ''}`}
        onClick={closeCart}
      />

      {/* Sidebar */}
      <aside className={`cart-sidebar${isCartOpen ? ' open' : ''}`}>
        <div className="cart-header">
          <span>🛍️ Your Cart</span>
          <button className="cart-close-btn" onClick={closeCart}>✕</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">🛍️</div>
              <p>Your cart is empty</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.4rem' }}>Add some products to get started</p>
            </div>
          ) : (
            cart.map(item => {
              const price = item.discountPrice ?? item.price;
              return (
                <div key={item.id} className="cart-item">
                  <div style={{ position: 'relative', width: 72, height: 90, flexShrink: 0 }}>
                    <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover', borderRadius: 16 }} sizes="72px" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">৳{price}</div>
                    <div className="cart-qty-controls">
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span style={{ fontWeight: 700, minWidth: 20, textAlign: 'center' }}>{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal</span>
              <span>৳{cartTotal}</span>
            </div>
            <CheckoutModal />
          </div>
        )}
      </aside>
    </>
  );
}
