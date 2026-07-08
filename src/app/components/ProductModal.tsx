'use client';

import { useState } from 'react';
import type { Product } from '@/app/data/products';
import { useCart } from '@/app/context/CartContext';

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ProductModal({ product, onClose }: Props) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-gradient-to-br from-black/90 via-gray-900/90 to-black/90 border border-white/10 rounded-3xl shadow-2xl shadow-pink-500/10 overflow-hidden animate-scaleIn"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition-all z-10"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="aspect-[16/9] bg-gradient-to-br from-pink-900/50 via-red-900/40 to-rose-900/50 flex items-center justify-center relative">
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <svg className="w-24 h-24 text-pink-400/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs font-medium text-pink-300 border border-pink-500/20">
            {product.category}
          </span>
        </div>

        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-bold text-white">{product.name}</h2>
          <p className="text-white/70 leading-relaxed text-sm">
            {product.description}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-400">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAdd}
              className={`
                px-6 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider
                transition-all duration-300
                ${added
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-gradient-to-r from-pink-600 to-red-600 text-white hover:from-pink-500 hover:to-red-500 shadow-lg shadow-pink-600/25 hover:scale-105'
                }
              `}
            >
              {added ? '✓ Agregado al Carrito' : 'Agregar al Carrito'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
