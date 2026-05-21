'use client';

import { useCart } from '@/context/CartContext';

export default function Toast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div className={`toast${toast.isError ? ' error' : ''}`} role="alert">
      {toast.message}
    </div>
  );
}
