import { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import Navbar from '../components/Storefront/Navbar';
import Hero from '../components/Storefront/Hero';
import ProductCard from '../components/Storefront/ProductCard';
import { WHATSAPP_NUMBER } from '../config/contact';

const CATEGORIES = ['Todos', 'Quesos', 'Cremas', 'Requesón', 'Calostros'];

function openWhatsApp(msg = 'Hola, me gustaria hacer un pedido. Tienen disponibilidad?') {
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

const FEATURES = [
  { icon: '🐄', title: 'Leche Natural',       desc: 'Directo del ganado, sin aditivos ni conservadores' },
  { icon: '🤝', title: 'Hecho a Mano',        desc: 'Cada pieza elaborada con técnica artesanal tradicional' },
  { icon: '🌿', title: 'Sin Conservadores',   desc: 'Producto fresco y puro, tal como la naturaleza lo hace' },
  { icon: '📦', title: 'Entrega a Domicilio', desc: 'Llevamos tu pedido directo a la puerta de tu hogar' },
];

export default function Home() {
  const { products, loading, error } = useProducts();
  const [activeCategory, setActiveCategory] = useState('Todos');

  const filtered = activeCategory === 'Todos'
    ? products
    : products.filter((p) => p.categoria === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <Navbar />
      <Hero />

      {/* Features */}
      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {FEATURES.map((f) => (
              <div key={f.title} className="text-center group">
                <div className="text-4xl mb-3 transition-transform group-hover:scale-110 duration-200">
                  {f.icon}
                </div>
                <h4 className="font-bold text-gray-800 dark:text-gray-100 mb-1 text-sm md:text-base">{f.title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs md:text-sm leading-snug">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Productos */}
      <section id="productos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-2">
            Nuestros Productos
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            Quesos, cremas y especialidades artesanales elaboradas con leche fresca y pura tradición
          </p>
        </div>

        {/* Filtros */}
        <div className="flex gap-2 flex-wrap justify-center mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-cream-600 text-white shadow-md shadow-cream-200 dark:shadow-cream-900'
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-cream-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700 hover:border-cream-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cream-600" />
          </div>
        )}

        {error && (
          <div className="bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl mb-6">
            Error al cargar productos: {error}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <span className="text-7xl">🧀</span>
            <p className="text-gray-400 dark:text-gray-500 mt-4 text-lg font-medium">
              No hay productos en esta categoría todavía.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ── Banner calostros ───────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sage-700 via-sage-600 to-sage-500 py-16 md:py-20">
        {/* Blobs de fondo */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-sage-900/25 rounded-full blur-3xl pointer-events-none" />
        {/* Patrón de puntos */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '22px 22px' }}
        />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* Texto */}
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
                ⏳ Temporada especial
              </span>
              <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                ✨ Calostros<br className="hidden md:block" /> disponibles
              </h3>
              <p className="text-sage-100 text-lg leading-relaxed mb-5">
                Producto de temporada limitado.<br />No te quedes sin los tuyos.
              </p>

              {/* Indicador de disponibilidad */}
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-lg px-4 py-2 mb-7">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white text-sm font-medium">Disponible esta semana</span>
              </div>

              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <button
                  onClick={() => openWhatsApp('Hola, me gustaria pedir Calostros. Tienen disponibles? Gracias!')}
                  className="bg-white text-sage-700 hover:bg-sage-50 active:scale-95 font-bold py-3 px-8 rounded-xl transition-all shadow-xl shadow-sage-900/30 hover:shadow-2xl"
                >
                  Pedir Ahora
                </button>
                <button
                  onClick={() => { setActiveCategory('Calostros'); scrollTo('productos'); }}
                  className="border-2 border-white/50 text-white hover:bg-white/10 font-semibold py-3 px-6 rounded-xl transition-all"
                >
                  Ver más
                </button>
              </div>
            </div>

            {/* Visual decorativo */}
            <div className="hidden md:flex justify-center">
              <div className="relative">
                <div className="w-52 h-52 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/20 shadow-2xl">
                  <span className="text-8xl select-none">🥛</span>
                </div>
                {/* Anillo exterior */}
                <div
                  className="absolute inset-0 w-52 h-52 rounded-full border-2 border-dashed border-white/20 animate-spin"
                  style={{ animationDuration: '18s' }}
                />
                <div className="absolute -top-4 -right-10 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-3 py-2 text-white text-xs font-bold whitespace-nowrap">
                  🌿 100% Natural
                </div>
                <div className="absolute -bottom-4 -left-10 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-3 py-2 text-white text-xs font-bold whitespace-nowrap">
                  ⏰ Tiempo limitado
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Separador ondulado */}
      <div className="bg-gradient-to-br from-sage-700 via-sage-600 to-sage-500 -mb-1">
        <svg viewBox="0 0 1440 48" className="w-full block" style={{ fill: '#B8781E' }} preserveAspectRatio="none">
          <path d="M0,48 C240,0 480,40 720,20 C960,0 1200,40 1440,16 L1440,48 Z" />
        </svg>
      </div>

      {/* ── CTA principal ──────────────────────────────── */}
      <section className="relative overflow-hidden py-16 md:py-20" style={{ background: 'linear-gradient(135deg, #B8781E 0%, #D4A850 50%, #E8C06A 100%)' }}>
        {/* Blobs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-900/20 rounded-full blur-3xl pointer-events-none" />
        {/* Patrón de puntos */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '26px 26px' }}
        />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-4xl mb-4 block select-none">🌸</span>
          <h3 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            ¿Listo para probar<br className="hidden md:block" /> lo artesanal?
          </h3>
          <p className="text-amber-100 text-lg max-w-lg mx-auto mb-8 leading-relaxed">
            Visítanos o haz tu pedido. Siempre fresco, siempre hecho a mano.
          </p>

          {/* Chips de características */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {['🐄 Leche natural', '🤝 Hecho a mano', '📦 Entrega a domicilio', '⭐ Calidad garantizada'].map(item => (
              <span
                key={item}
                className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-semibold px-4 py-1.5 rounded-full"
              >
                {item}
              </span>
            ))}
          </div>

          <button
            onClick={() => openWhatsApp()}
            className="bg-white text-amber-800 hover:bg-amber-50 active:scale-95 font-extrabold py-4 px-14 rounded-2xl transition-all shadow-2xl shadow-amber-900/30 hover:shadow-3xl text-lg"
          >
            Hacer un Pedido
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contacto" className="bg-gray-900 dark:bg-black text-white py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold mb-1 text-cream-400">
            🌸 Florecilla Silvestre
          </h2>
          <p className="text-gray-400 text-sm mb-6">Quesos artesanales del campo a tu mesa</p>
          <div className="flex justify-center gap-8 text-sm text-gray-500 mb-6">
            <button onClick={() => scrollTo('hero')} className="hover:text-white transition">Inicio</button>
            <button onClick={() => scrollTo('productos')} className="hover:text-white transition">Productos</button>
            <button onClick={() => openWhatsApp()} className="hover:text-white transition">Contacto</button>
          </div>
          <p className="text-gray-600 text-xs">
            &copy; 2026 Florecilla Silvestre. Todos los derechos reservados por <span className="text-cream-400 font-semibold">dkt-devs</span>.
          </p>
        </div>
      </footer>
    </div>
  );
}
