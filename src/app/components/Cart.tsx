'use client';

import { useCart } from '@/app/context/CartContext';

const PHONE = '584247405708';

export default function Cart() {
  const { items, removeFromCart, clearCart, totalPrice, totalItems, isOpen, closeCart } = useCart();

  const getWhatsAppMessage = () => {
    const productLines = items
      .map(i => `- ${i.name} x${i.quantity} = $${(i.price * i.quantity).toFixed(2)}`)
      .join('%0A');
    const total = `%0A%0A🧾 *TOTAL: $${totalPrice.toFixed(2)}*`;
    return `¡Hola! Quiero realizar el siguiente pedido:%0A%0A🛒 *Mi Carrito:*%0A${productLines}${total}%0A%0A📦 *SACHA SEX SHOP*`;
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md z-50 transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="h-full bg-black/85 backdrop-blur-xl border-l border-white/10 shadow-2xl flex flex-col">
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <div>
              <h2 className="text-xl font-bold text-white">Tu Carrito</h2>
              <p className="text-sm text-pink-300/70">
                {totalItems} {totalItems === 1 ? 'producto' : 'productos'}
              </p>
            </div>
            <button
              onClick={closeCart}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all duration-300 hover:rotate-90"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-thin">
            {items.length === 0 ? (
              <div className="text-center py-16">
                <svg className="w-16 h-16 mx-auto text-white/20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <p className="text-white/40 text-lg">Tu carrito está vacío</p>
                <p className="text-white/20 text-sm mt-1">Agrega productos para empezar</p>
              </div>
            ) : (
              items.map(item => (
                <div
                  key={item.id}
                  className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-pink-500/30 transition-all duration-300 group"
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-600/30 to-red-600/30 flex-shrink-0 flex items-center justify-center border border-white/10">
                      <svg className="w-8 h-8 text-pink-400/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white font-medium truncate">{item.name}</h3>
                      <p className="text-pink-300 font-bold mt-1">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-white/50 hover:text-red-400 transition-colors flex items-center gap-1"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                          Quitar
                        </button>
                        <span className="text-white/40 text-xs">Cant: {item.quantity}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-white/10 px-6 py-5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-white/60">Subtotal</span>
                <span className="text-white font-bold text-lg">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={clearCart}
                  className="flex-1 py-3 rounded-xl border border-white/20 text-white/60 hover:border-red-400/50 hover:text-red-400 transition-all duration-300 text-sm"
                >
                  Vaciar
                </button>
                <a
                  href={`https://wa.me/${PHONE}?text=${getWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-green-500/20"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Comprar por WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
