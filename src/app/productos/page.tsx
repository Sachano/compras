'use client';

import { useState } from 'react';
import { products, categories } from '@/app/data/products';
import { useCart } from '@/app/context/CartContext';
import ProductCard from '@/app/components/ProductCard';
import Cart from '@/app/components/Cart';
import ParticlesBackground from '@/app/components/ParticlesBackground';

export default function Productos() {
  const { toggleCart, totalItems } = useCart();
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const filtered = activeCategory === 'Todos'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <>
      <ParticlesBackground />
      <Cart />

      <div className="relative z-10 min-h-screen pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-400">
                Productos
              </h1>
              <p className="text-white/40 text-sm mt-1">
                {filtered.length} {filtered.length === 1 ? 'producto disponible' : 'productos disponibles'}
              </p>
            </div>

            {/* Cart toggle button */}
            <button
              onClick={toggleCart}
              className="relative group px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-pink-500/50 transition-all duration-300 hover:bg-white/10"
            >
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white/70 group-hover:text-pink-300 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <span className="text-white/70 group-hover:text-white transition-colors text-sm font-medium">
                  Carrito
                </span>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-pink-500 to-red-500 text-white text-[10px] font-bold min-w-[20px] h-5 px-1.5 rounded-full flex items-center justify-center animate-pulse shadow-lg shadow-pink-500/30">
                    {totalItems}
                  </span>
                )}
                <svg className={`w-4 h-4 text-white/40 transition-transform duration-300`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {['Todos', ...categories].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`
                  px-4 py-2 rounded-full text-xs font-medium tracking-wide
                  transition-all duration-300 border
                  ${activeCategory === cat
                    ? 'bg-gradient-to-r from-pink-600 to-red-600 text-white border-transparent shadow-lg shadow-pink-600/20'
                    : 'bg-white/5 text-white/60 border-white/10 hover:border-pink-500/30 hover:text-white'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/40 text-lg">No hay productos en esta categoría</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
