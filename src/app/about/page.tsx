'use client';

export default function About() {
  return (
    <div className="relative z-10 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16 animate-fadeInUp">
          <h1 className="text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-red-400 to-rose-400 mb-6">
            Sobre Nosotros
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-pink-500 to-red-500 mx-auto rounded-full" />
        </div>

        <div className="space-y-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            <h2 className="text-2xl font-bold text-white mb-4">¿Quiénes Somos?</h2>
            <p className="text-white/70 leading-relaxed text-lg">
              <strong className="text-pink-300">SACHA SEX SHOP, C.A.</strong> es una tienda especializada en bienestar
              sexual y salud íntima. Nacimos con la misión de ofrecer productos de alta calidad que promuevan
              una vida sexual plena, saludable y libre de tabúes.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl font-bold text-white mb-4">Nuestra Misión</h2>
            <p className="text-white/70 leading-relaxed text-lg">
              Brindar a nuestros clientes una experiencia de compra discreta, profesional y segura,
              ofreciendo productos cuidadosamente seleccionados para el placer, la salud y el autocuidado.
              Creemos en la educación sexual como herramienta de empoderamiento.
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-2xl font-bold text-white mb-4">¿En qué nos enfocamos?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: 'Placer y Erótica', desc: 'Juguetes eróticos y accesorios para explorar tu sexualidad de forma segura y divertida.' },
                { title: 'Salud Íntima', desc: 'Productos para el cuidado y bienestar de tu salud sexual, con los más altos estándares.' },
                { title: 'Lencería', desc: 'Prendas elegantes y sensuales para realzar tu confianza y complicidad.' },
                { title: 'Autocuidado', desc: 'Todo para tu bienestar personal, desde masajes hasta productos de relajación.' },
              ].map((item, i) => (
                <div key={i} className="bg-white/[0.03] rounded-xl p-5 border border-white/5 hover:border-pink-500/30 transition-all duration-300">
                  <h3 className="text-pink-300 font-semibold mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-pink-600/10 to-red-600/10 backdrop-blur-xl border border-pink-500/20 rounded-2xl p-8 text-center animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-xl font-bold text-white mb-4">Compromiso con la Discreción</h2>
            <p className="text-white/70 leading-relaxed">
              Todos nuestros envíos son completamente discretos. Respetamos tu privacidad y
              nos aseguramos de que cada compra llegue a tus manos sin identificar su contenido.
            </p>
          </div>

          <div className="text-center pt-8 animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
            <p className="text-white/40 text-sm">
              © 2026 SACHA SEX SHOP, C.A. — Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
