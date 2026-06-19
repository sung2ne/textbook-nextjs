'use client';

import { useState } from 'react';

export default function AddToCartButton({ productId }: { productId: number }) {
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  async function handleAddToCart() {
    setAdding(true);
    await fetch('/api/cart', {
      method: 'POST',
      body: JSON.stringify({ productId }),
    });
    setAdded(true);
    setAdding(false);
  }

  return (
    <button onClick={handleAddToCart} disabled={adding}>
      {adding ? '추가 중...' : added ? '장바구니에 추가됨' : '장바구니에 추가'}
    </button>
  );
}
