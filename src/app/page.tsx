'use client';

import Link from 'next/link';
import ParticlesBackground from '@/app/components/ParticlesBackground';
import { useCart } from '@/app/context/CartContext';
import Cart from '@/app/components/Cart';

export default function Home() {
  const { toggleCart, totalItems } = useCart();

  return (
    <>
      <ParticlesBackground />
      <Cart />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="animate-flame inline-block mb-6">
              <span className="inline-block text-sm uppercase tracking-[0.3em] text-pink-400/70 font-medium">
                Bienestar · Placer · Discreción
              </span>
            </div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold mb-8 animate-glowPulse">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-red-400 to-rose-400">
                SACHA
              </span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-red-400 text-4xl sm:text-5xl md:text-6xl">
                SEX SHOP
              </span>
            </h1>

            <p className="text-xl sm:text-2xl md:text-3xl font-light animate-hotText mb-4">
              Donde tus fantasías cobran vida
            </p>
            <p className="text-sm sm:text-base text-white/30 max-w-lg mx-auto animate-textGlow" style={{ animation: 'textGlow 2s ease-in-out infinite' }}>
              Explora un mundo de placer, salud y bienestar diseñado para ti
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
            <Link
              href="/productos"
              className="group relative px-10 py-4 rounded-2xl bg-gradient-to-r from-pink-600 to-red-600 text-white font-bold text-lg overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-pink-500/30"
            >
              <span className="relative z-10">Explorar Productos</span>
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
            </Link>

            <button
              onClick={toggleCart}
              className="group relative px-8 py-4 rounded-2xl border border-white/10 text-white/80 font-semibold overflow-hidden transition-all duration-500 hover:border-pink-500/50 hover:text-white"
            >
              <span className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                Ver Carrito
                {totalItems > 0 && (
                  <span className="bg-pink-500 text-white text-xs font-bold px-2 py-0.5 rounded-full animate-pulse">
                    {totalItems}
                  </span>
                )}
              </span>
            </button>
          </div>

          <div className="mt-24 flex items-center justify-center gap-4 text-white/20 text-sm animate-fadeInUp" style={{ animationDelay: '1s' }}>
            <span className="w-8 h-px bg-white/10" />
            <span>100% Discreto · Envíos Seguros</span>
            <span className="w-8 h-px bg-white/10" />
          </div>
        </div>
      </div>
    </>
  );
}
