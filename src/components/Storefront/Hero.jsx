import { WHATSAPP_NUMBER } from '../../config/contact';

export default function Hero() {
  const scrollToProducts = () => {
    document.getElementById('productos')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = () => {
    const msg = encodeURIComponent('Hola, me gustaria hacer un pedido. Pueden decirme que productos tienen disponibles? Gracias!');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-br from-cream-50 via-cream-100 to-sage-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 md:py-24 transition-colors duration-300">
      {/* Blobs decorativos */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-cream-200 dark:bg-cream-900 rounded-full opacity-40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sage-200 dark:bg-sage-900 rounded-full opacity-30 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Texto */}
          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 bg-sage-100 dark:bg-sage-900 text-sage-700 dark:text-sage-300 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              🌸 Quesos Artesanales
            </span>

            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-5">
              Del campo<br />
              a tu <span className="text-cream-600 dark:text-cream-400">mesa</span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
              Queso fresco, crema, requesón y calostros de temporada.
              Elaborados artesanalmente con leche natural y mucho amor.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <button
                onClick={scrollToProducts}
                className="bg-cream-600 hover:bg-cream-700 active:scale-95 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-cream-200 dark:shadow-cream-900"
              >
                Ver Productos
              </button>
              <button
                onClick={openWhatsApp}
                className="border-2 border-sage-500 dark:border-sage-400 text-sage-600 dark:text-sage-400 hover:bg-sage-50 dark:hover:bg-sage-900/30 font-bold py-3 px-8 rounded-xl transition-all"
              >
                Hacer un Pedido
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center md:justify-start mt-10 pt-8 border-t border-cream-200 dark:border-gray-700">
              <div>
                <p className="text-2xl font-extrabold text-gray-900 dark:text-white">100%</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Artesanal</p>
              </div>
              <div className="w-px bg-gray-200 dark:bg-gray-700" />
              <div>
                <p className="text-2xl font-extrabold text-gray-900 dark:text-white">Leche</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">100% Natural</p>
              </div>
              <div className="w-px bg-gray-200 dark:bg-gray-700" />
              <div>
                <p className="text-2xl font-extrabold text-gray-900 dark:text-white">★ 5.0</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Calificación</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="hidden md:flex items-center justify-center">
            <div className="relative">
              <div className="w-72 h-72 bg-gradient-to-br from-cream-100 to-cream-300 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center shadow-2xl">
                <span className="text-9xl select-none">🧀</span>
              </div>

              <div
                className="absolute inset-0 w-72 h-72 rounded-full border-4 border-dashed border-cream-300 dark:border-cream-700 animate-spin"
                style={{ animationDuration: '22s' }}
              />

              <div className="absolute -top-4 -left-10 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-3 flex items-center gap-2.5">
                <span className="text-2xl">🥛</span>
                <div>
                  <p className="text-xs font-bold text-gray-800 dark:text-gray-100">Queso Fresco</p>
                  <p className="text-xs text-cream-600 dark:text-cream-400 font-semibold">Mas vendido</p>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-10 bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-3 flex items-center gap-2.5">
                <span className="text-2xl">🌿</span>
                <div>
                  <p className="text-xs font-bold text-gray-800 dark:text-gray-100">Sin conservadores</p>
                  <p className="text-xs text-sage-600 dark:text-sage-400 font-semibold">100% Natural</p>
                </div>
              </div>

              <div className="absolute top-4 -right-8 bg-sage-600 text-white rounded-xl shadow-lg px-3 py-1.5">
                <p className="text-xs font-bold">Calostros</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
