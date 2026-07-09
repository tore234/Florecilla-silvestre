import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart, LogIn, Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

/* ══════════════════════════════════════════════
   FALLING PARTICLES — flores, hojas y gotitas
   ══════════════════════════════════════════════ */
function FallingParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Colores de la identidad: rosa, crema, ámbar, salvia
    const COLOR_BY_TYPE = {
      flower: ['#E8A8B8', '#F2C4D0', '#D4789A', '#F9DDE5'],
      leaf:   ['#84A87E', '#5A7548', '#B5C9A8', '#3D5C33'],
      drop:   ['#D4A850', '#E8C06A', '#F5E5C0', 'rgba(255,255,255,0.9)'],
    };
    const TYPES = ['flower', 'leaf', 'drop'];

    const mkParticle = (randomY = false) => {
      const type = TYPES[Math.floor(Math.random() * TYPES.length)];
      const colors = COLOR_BY_TYPE[type];
      return {
        x:         Math.random() * window.innerWidth,
        y:         randomY
                     ? window.scrollY + Math.random() * window.innerHeight * 0.75
                     : window.scrollY + Math.random() * 64,
        size:      Math.random() * 5 + 3,
        speedY:    Math.random() * 1.0 + 0.35,
        drift:     (Math.random() - 0.5) * 0.5,
        wobble:    Math.random() * Math.PI * 2,
        wobbleAmp: Math.random() * 1.0 + 0.3,
        wobbleSpd: Math.random() * 0.022 + 0.006,
        rotation:  Math.random() * Math.PI * 2,
        rotSpd:    (Math.random() - 0.5) * 0.03,
        color:     colors[Math.floor(Math.random() * colors.length)],
        type,
        opacity:   Math.random() * 0.55 + 0.30,
      };
    };

    // Flor de 5 pétalos (identidad Florecilla)
    const drawFlower = (ctx, x, y, size, rotation, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      for (let i = 0; i < 5; i++) {
        ctx.rotate((Math.PI * 2) / 5);
        ctx.beginPath();
        ctx.ellipse(0, -size * 0.9, size * 0.38, size * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Centro amarillo dorado
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = '#F0C040';
      ctx.fill();
      ctx.restore();
    };

    // Hoja de hierba
    const drawLeaf = (ctx, x, y, size, rotation, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -size * 1.1);
      ctx.quadraticCurveTo(size * 0.7, -size * 0.2, 0, size * 0.5);
      ctx.quadraticCurveTo(-size * 0.7, -size * 0.2, 0, -size * 1.1);
      ctx.fill();
      // Nervio central
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.lineWidth = size * 0.12;
      ctx.beginPath();
      ctx.moveTo(0, -size * 1.0);
      ctx.lineTo(0, size * 0.4);
      ctx.stroke();
      ctx.restore();
    };

    // Gotita de leche
    const drawDrop = (ctx, x, y, size, rotation, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, size * 0.3, size * 0.75, 0, Math.PI * 2);
      ctx.moveTo(-size * 0.55, size * 0.3);
      ctx.quadraticCurveTo(0, -size * 1.1, size * 0.55, size * 0.3);
      ctx.fill();
      ctx.restore();
    };

    const particles = Array.from({ length: 55 }, () => mkParticle(true));

    let animId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const scrollY = window.scrollY;
      const vh      = canvas.height;

      particles.forEach((p, i) => {
        p.wobble   += p.wobbleSpd;
        p.x        += p.drift + Math.sin(p.wobble) * p.wobbleAmp;
        p.y        += p.speedY;
        p.rotation += p.rotSpd;

        const viewY = p.y - scrollY;

        if (viewY > vh * 0.88 || viewY < -20 || p.x < -20 || p.x > canvas.width + 20) {
          particles[i] = mkParticle(false);
          return;
        }

        const fadeStart = vh * 0.50;
        const fadeEnd   = vh * 0.85;
        let alpha = p.opacity;
        if (viewY > fadeStart) {
          alpha *= Math.max(0, 1 - (viewY - fadeStart) / (fadeEnd - fadeStart));
        }

        ctx.globalAlpha = alpha;

        if (p.type === 'flower') {
          drawFlower(ctx, p.x, viewY, p.size, p.rotation, p.color);
        } else if (p.type === 'leaf') {
          drawLeaf(ctx, p.x, viewY, p.size, p.rotation, p.color);
        } else {
          drawDrop(ctx, p.x, viewY, p.size * 0.85, p.rotation, p.color);
        }

        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 9 }}
    />
  );
}

const NAV_LINKS = [
  { label: 'Inicio',    sectionId: null },
  { label: 'Productos', sectionId: 'productos' },
  { label: 'Contacto',  sectionId: 'contacto' },
];

/* ══════════════════════════════════════════════
   NAVBAR
   ══════════════════════════════════════════════ */
export default function Navbar() {
  const [isOpen, setIsOpen]               = useState(false);
  const [showParticles, setShowParticles] = useState(true);
  const [scrolled, setScrolled]           = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const { isDark, toggle }                = useTheme();
  const location                          = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Detecta qué sección está visible para marcar el link activo
      const sections = ['productos', 'contacto'];
      let current = null;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 100) current = id;
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  const scrollTo = (sectionId) => {
    setIsOpen(false);
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const isActive = (sectionId) => {
    if (!sectionId) return activeSection === null && window.scrollY < 80;
    return activeSection === sectionId;
  };

  return (
    <>
      {showParticles && <FallingParticles />}

      <nav
        className={[
          'fixed top-0 left-0 right-0 transition-all duration-300',
          scrolled
            ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg shadow-cream-100/40 dark:shadow-gray-900/60'
            : 'bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm',
        ].join(' ')}
        style={{ zIndex: 50 }}
      >
        {/* Barra de acento de marca */}
        <div className="h-0.5 bg-gradient-to-r from-cream-400 via-rose-300 to-sage-400" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">

            {/* ── Logo ─────────────────────────────── */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <span className="text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                🌸
              </span>
              <div className="leading-tight">
                <span className="block text-base font-extrabold tracking-tight text-gray-900 dark:text-white">
                  Florecilla
                </span>
                <span className="block text-[11px] font-medium tracking-widest text-cream-600 dark:text-cream-400 uppercase -mt-0.5">
                  Silvestre
                </span>
              </div>
            </Link>

            {/* ── Links desktop ─────────────────────── */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map(({ label, sectionId }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(sectionId)}
                  className={[
                    'relative px-3 py-2 text-sm font-medium transition-colors duration-200 group',
                    isActive(sectionId)
                      ? 'text-cream-600 dark:text-cream-400'
                      : 'text-gray-700 dark:text-gray-300 hover:text-cream-600 dark:hover:text-cream-400',
                  ].join(' ')}
                >
                  {label}
                  <span className={[
                    'absolute bottom-0.5 left-3 right-3 h-0.5 bg-cream-500 transition-transform duration-250 origin-left rounded-full',
                    isActive(sectionId) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
                  ].join(' ')} />
                </button>
              ))}
            </div>

            {/* ── Acciones derecha ─────────────────── */}
            <div className="flex items-center gap-0.5">

              {/* Partículas */}
              <button
                onClick={() => setShowParticles(p => !p)}
                title={showParticles ? 'Pausar efecto' : 'Activar efecto'}
                className={[
                  'p-2 rounded-full text-base leading-none select-none transition-all duration-200',
                  showParticles
                    ? 'bg-rose-50 dark:bg-rose-900/30 ring-2 ring-rose-200 dark:ring-rose-700'
                    : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800',
                ].join(' ')}
              >
                {showParticles ? '🌸' : '🌾'}
              </button>

              {/* Modo oscuro */}
              <button
                onClick={toggle}
                title={isDark ? 'Modo claro' : 'Modo oscuro'}
                className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-cream-600 dark:hover:text-cream-400 transition-all duration-200"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {/* Carrito */}
              <button
                className="relative p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-cream-600 dark:hover:text-cream-400 transition-all duration-200"
                title="Carrito"
              >
                <ShoppingCart size={20} />
                <span className="absolute top-1 right-1 bg-rose-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none shadow-sm">
                  0
                </span>
              </button>

              {/* Admin pill — desktop */}
              <Link
                to="/admin"
                className="hidden md:flex items-center gap-1.5 ml-1 bg-cream-600 hover:bg-cream-700 active:scale-95 text-white text-sm font-semibold px-4 py-1.5 rounded-full transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <LogIn size={15} />
                Admin
              </Link>

              {/* Hamburguesa — móvil */}
              <button
                onClick={() => setIsOpen(o => !o)}
                className="md:hidden p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
              >
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Menú móvil con transición ───────────── */}
        <div
          className={[
            'md:hidden overflow-hidden transition-all duration-300 border-t border-cream-100 dark:border-gray-700',
            isOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0',
          ].join(' ')}
        >
          <div className="px-4 py-3 space-y-1 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md">
            {NAV_LINKS.map(({ label, sectionId }) => (
              <button
                key={label}
                onClick={() => scrollTo(sectionId)}
                className={[
                  'w-full text-left flex items-center gap-2 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm',
                  isActive(sectionId)
                    ? 'text-cream-600 dark:text-cream-400 bg-cream-50 dark:bg-gray-800'
                    : 'text-gray-700 dark:text-gray-300 hover:text-cream-600 dark:hover:text-cream-400 hover:bg-cream-50 dark:hover:bg-gray-800',
                ].join(' ')}
              >
                {label}
              </button>
            ))}
            <div className="pt-1 border-t border-gray-100 dark:border-gray-700">
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 text-cream-600 dark:text-cream-400 hover:bg-cream-50 dark:hover:bg-gray-800 rounded-lg transition-colors font-semibold text-sm"
              >
                <LogIn size={16} />
                Iniciar sesión Admin
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Espaciador para compensar el navbar fixed */}
      <div className="h-[66px]" />
    </>
  );
}
