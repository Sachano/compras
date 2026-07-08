import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/app/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SACHA SEX SHOP - Placer, Salud y Bienestar",
  description: "Tienda especializada en bienestar sexual, juguetes eróticos, lencería y salud íntima. Envíos discretos.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gradient-to-br from-[#0a0a0a] via-[#1a0a0f] to-[#0a0a0f]">
        <CartProvider>
          <header className="fixed top-0 left-0 right-0 z-30 bg-black/60 backdrop-blur-xl border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <Link
                  href="/"
                  className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-400 hover:from-pink-300 hover:to-red-300 transition-all duration-300"
                >
                  SACHA SEX SHOP
                </Link>
                <nav className="flex items-center gap-1">
                  <Link
                    href="/"
                    className="px-4 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    Inicio
                  </Link>
                  <Link
                    href="/productos"
                    className="px-4 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    Productos
                  </Link>
                  <Link
                    href="/about"
                    className="px-4 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    Sobre Nosotros
                  </Link>
                </nav>
              </div>
            </div>
          </header>

          <main className="flex-grow pt-16">{children}</main>

          <footer className="relative z-10 border-t border-white/5 bg-black/40 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
              <p className="text-white/30 text-sm">
                © 2026 SACHA SEX SHOP, C.A. — Placer, salud y bienestar con total discreción.
              </p>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
