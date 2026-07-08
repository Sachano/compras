'use client';

import { useState, useRef, useCallback } from 'react';
import type { Product } from '@/app/data/products';
import { useCart } from '@/app/context/CartContext';
import ProductModal from './ProductModal';

interface Props {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: Props) {
  const { addToCart } = useCart();
  const [expanded, setExpanded] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [added, setAdded] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = useCallback(() => {
    timerRef.current = setTimeout(() => setExpanded(true), 5000);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setExpanded(false);
  }, []);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <>
      <div
        onClick={() => setShowModal(true)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`
          group cursor-pointer rounded-2xl border border-white/10
          bg-gradient-to-br from-white/5 to-white/[0.02]
          backdrop-blur-sm overflow-hidden
          transition-all duration-500 ease-out
          hover:border-pink-500/40 hover:shadow-xl hover:shadow-pink-500/10
          ${expanded ? 'scale-105 shadow-2xl shadow-pink-500/20 border-pink-500/50' : ''}
        `}
        style={{
          animationDelay: `${index * 80}ms`,
          animation: 'fadeInUp 0.6s ease-out forwards',
          opacity: 0,
        }}
      >
        <div className="aspect-[4/3] bg-gradient-to-br from-pink-900/40 via-red-900/30 to-rose-900/40 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

          <svg className="w-20 h-20 text-pink-400/30 group-hover:text-pink-300/50 transition-all duration-500 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>

          {expanded && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-5 animate-fadeIn">
              <p className="text-white/90 text-xs leading-relaxed line-clamp-4">
                {product.description}
              </p>
              <span className="text-pink-300 text-[10px] mt-2 font-medium tracking-wider uppercase">
                ★ Click para más detalles
              </span>
            </div>
          )}

          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-[10px] font-medium text-pink-300 border border-pink-500/20">
              {product.category}
            </span>
          </div>
        </div>

        <div className="p-5">
          <h3 className="text-white font-semibold text-base truncate group-hover:text-pink-300 transition-colors">
            {product.name}
          </h3>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-400">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAddToCart}
              className={`
                px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider
                transition-all duration-300 transform
                ${added
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30 scale-110'
                  : 'bg-gradient-to-r from-pink-600 to-red-600 text-white hover:from-pink-500 hover:to-red-500 hover:scale-105 shadow-lg shadow-pink-600/25'
                }
              `}
            >
              {added ? '✓ Agregado' : 'Carrito +'}
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <ProductModal product={product} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
