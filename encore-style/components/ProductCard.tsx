'use client';

import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const displayPrice = product.discountPrice ?? product.price;

  return (
    <div className="product-card">
      <div className="product-img-wrapper">
        <Image
          src={product.image}
          alt={product.name}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, 33vw"
          onError={() => {}}
        />
        {product.discountPrice && <span className="product-badge">SALE</span>}
      </div>
      <div className="product-info">
        <div className="product-title">{product.name}</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
          <span className="product-price">৳{displayPrice}</span>
          {product.discountPrice && (
            <span className="product-old-price">৳{product.price}</span>
          )}
        </div>
        <button className="btn-dark" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}
