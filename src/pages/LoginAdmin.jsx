import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Lock, Mail, Home, ChevronRight, Sparkles, ShieldCheck, Eye, EyeOff, Package, BarChart2, ImagePlus, Tags } from 'lucide-react';

/* ── Ícono Google ─────────────────────────────── */
function GoogleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className="flex-shrink-0">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

/* ── Spinner ──────────────────────────────────── */
function Spinner() {
  return (
    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

/* ── Mapa errores ─────────────────────────────── */
const getErrorMsg = (msg = '') => {
  if (msg.includes('operation-not-allowed'))
    return 'Método de inicio de sesión no habilitado. Ve a Firebase Console → Authentication → Sign-in method y activa Google y Correo/Contraseña.';
  if (msg.includes('user-not-found') || msg.includes('invalid-credential') || msg.includes('wrong-password'))
    return 'Correo o contraseña incorrectos. Verifica tus datos.';
  if (msg.includes('too-many-requests'))
    return 'Demasiados intentos. Espera unos minutos e intenta de nuevo.';
  if (msg.includes('network-request-failed'))
    return 'Sin conexión. Revisa tu red e intenta de nuevo.';
  if (msg.includes('popup-closed-by-user') || msg.includes('cancelled-popup-request'))
    return 'Cerraste la ventana de Google. Intenta de nuevo.';
  if (msg.includes('popup-blocked'))
    return 'El navegador bloqueó la ventana emergente. Permite popups para este sitio.';
  return `Error: ${msg}`;
};

export default function LoginAdmin() {
  const [email, setEmail]               = useState('');
  const [password, setPassword]         = useState('');
  const [showPass, setShowPass]         = useState(false);
  const [error, setError]               = useState('');
  const [isLoading, setIsLoading]       = useState(false);
  const [isGoogleLoading, setIsGoogle]  = useState(false);
  const [pressed, setPressed]           = useState('');
  const { user, login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (user) navigate('/dashboard'); }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setIsLoading(true);
    try { await login(email, password); navigate('/dashboard'); }
    catch (err) { setError(getErrorMsg(err.message)); }
    finally { setIsLoading(false); }
  };

  const handleGoogle = async () => {
    setError(''); setIsGoogle(true);
    try { await loginWithGoogle(); navigate('/dashboard'); }
    catch (err) { setError(getErrorMsg(err.message)); }
    finally { setIsGoogle(false); }
  };

  /* 3D press helper */
  const p3d = (id) => ({
    onMouseDown: () => setPressed(id),
    onMouseUp:   () => setPressed(''),
    onMouseLeave:() => setPressed(''),
  });

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-10 relative overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #FAF2E0 0%, #F0E4C4 40%, #E8D8AC 70%, #DFC990 100%)' }}
    >
      {/* ── Fondo decorativo ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Blobs */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, #E8C06A 0%, transparent 70%)' }} />
        <div className="absolute -bottom-40 -right-20 w-[480px] h-[480px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #5A7548 0%, transparent 70%)' }} />
        <div className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #B8781E 0%, transparent 70%)' }} />

        {/* Patrón hexagonal */}
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 4l22 13v26L30 56 8 43V17z' fill='none' stroke='%23B8781E' stroke-width='1.5'/%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px',
          }} />

        {/* Emojis flotantes decorativos */}
        <div className="absolute top-16 right-12 text-5xl opacity-15 rotate-12 select-none">🧀</div>
        <div className="absolute bottom-24 left-10 text-4xl opacity-10 -rotate-6 select-none">🌸</div>
        <div className="absolute top-1/3 right-8 text-3xl opacity-10 rotate-3 select-none">🥛</div>
        <div className="absolute bottom-16 right-1/4 text-3xl opacity-10 -rotate-12 select-none">✨</div>
      </div>

      {/* ══════════ TARJETA 3D ══════════ */}
      <div className="relative w-full max-w-md" style={{ perspective: '1400px' }}>
        <div
          className="relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden w-full"
          style={{
            transform: 'rotateX(0.8deg)',
            transformStyle: 'preserve-3d',
            boxShadow: [
              '0 2px 0 rgba(184,120,30,0.22)',
              '0 6px 0 rgba(184,120,30,0.12)',
              '0 14px 0 rgba(184,120,30,0.06)',
              '0 30px 60px -10px rgba(184,120,30,0.38)',
              '0 50px 100px -20px rgba(0,0,0,0.22)',
            ].join(', '),
          }}
        >

          {/* ══ HEADER ══ */}
          <div
            className="relative overflow-hidden px-8 pt-8 pb-7"
            style={{ background: 'linear-gradient(135deg, #E8C06A 0%, #C48A22 35%, #A06010 65%, #7A3A18 100%)' }}
          >
            {/* Capas de luz */}
            <div className="absolute inset-0"
              style={{ background: 'radial-gradient(ellipse at 75% 15%, rgba(255,220,100,0.28) 0%, transparent 60%)' }} />
            <div className="absolute inset-0"
              style={{ background: 'radial-gradient(ellipse at 10% 85%, rgba(100,40,10,0.35) 0%, transparent 55%)' }} />

            {/* Patrón puntitos */}
            <div className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }} />

            {/* Blobs header */}
            <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full opacity-10"
              style={{ background: 'radial-gradient(circle, white, transparent 70%)' }} />
            <div className="absolute -bottom-24 -left-12 w-64 h-64 rounded-full opacity-[0.07]"
              style={{ background: 'radial-gradient(circle, white, transparent 70%)' }} />

            {/* Botón Home */}
            <div className="relative flex justify-end mb-5">
              <Link
                to="/"
                className="group flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl transition-all"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  color: 'rgba(255,255,255,0.90)',
                  boxShadow: '0 3px 0 rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.22)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  backdropFilter: 'blur(10px)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.24)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.14)'; e.currentTarget.style.transform = ''; }}
              >
                <Home size={12} />
                Ir a Inicio
                <ChevronRight size={11} className="opacity-60 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {/* Logo + marca */}
            <div className="relative flex flex-col items-center text-center">
              {/* Badge logo 3D */}
              <div
                className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl mb-4 relative"
                style={{
                  background: 'linear-gradient(145deg, rgba(255,255,255,0.30), rgba(255,255,255,0.10))',
                  boxShadow: [
                    '0 8px 0 rgba(0,0,0,0.18)',
                    '0 14px 30px rgba(0,0,0,0.20)',
                    'inset 0 1px 0 rgba(255,255,255,0.45)',
                    'inset 0 -2px 0 rgba(0,0,0,0.10)',
                  ].join(', '),
                  backdropFilter: 'blur(14px)',
                }}
              >
                🌸
                {/* Brillo esquina */}
                <div className="absolute top-2 right-2.5 w-3 h-3 rounded-full opacity-60"
                  style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />
              </div>

              <div className="flex items-center gap-1.5 mb-1">
                <ShieldCheck size={12} className="text-white/55" />
                <span className="text-white/55 text-[10px] font-black uppercase tracking-[0.2em]">
                  Panel Administrativo
                </span>
              </div>

              <h1
                className="text-white text-3xl font-black leading-tight tracking-tight mb-1"
                style={{ textShadow: '0 2px 16px rgba(0,0,0,0.25)' }}
              >
                Florecilla Silvestre
              </h1>

              <div className="flex items-center gap-1.5">
                <Sparkles size={11} className="text-amber-200/75" />
                <p className="text-amber-200/75 text-xs font-medium">
                  Quesos artesanales · Del campo a tu mesa
                </p>
                <Sparkles size={11} className="text-amber-200/75" />
              </div>
            </div>

            {/* Píldora subtítulo */}
            <div className="relative flex justify-center mt-5">
              <div
                className="inline-flex items-center gap-2 px-5 py-2 rounded-2xl"
                style={{
                  background: 'rgba(0,0,0,0.18)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <Lock size={12} className="text-white/70" />
                <span className="text-white/80 text-xs font-semibold">
                  Inicia sesión para gestionar tu inventario
                </span>
              </div>
            </div>
          </div>

          {/* Barra rainbow */}
          <div className="h-[3px]"
            style={{ background: 'linear-gradient(90deg, #F0C060 0%, #5A7548 40%, #B8781E 70%, #7C5FA0 100%)' }} />

          {/* ══ CUERPO ══ */}
          <div className="px-8 py-7 space-y-5">

            {/* Panel de capacidades */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #fdfaf4 0%, #f5edd8 100%)',
                border: '1px solid rgba(184,120,30,0.18)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.80), 0 2px 12px rgba(184,120,30,0.08)',
              }}
            >
              {/* Cabecera del card */}
              <div
                className="px-4 py-2.5 flex items-center gap-2"
                style={{ background: 'linear-gradient(90deg, rgba(184,120,30,0.12), rgba(184,120,30,0.06))' }}
              >
                <ShieldCheck size={13} style={{ color: '#B8781E' }} />
                <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: '#B8781E' }}>
                  Acceso de Administrador
                </span>
              </div>

              {/* Grid de capacidades */}
              <div className="grid grid-cols-2 gap-0">
                {[
                  { icon: Package,    color: '#B8781E', bg: 'rgba(184,120,30,0.10)', label: 'Gestión de productos',  desc: 'Crea, edita y elimina artículos' },
                  { icon: BarChart2,  color: '#5A7548', bg: 'rgba(90,117,72,0.10)',  label: 'Estadísticas en vivo',  desc: 'Stock, categorías y alertas' },
                  { icon: ImagePlus,  color: '#7C5FA0', bg: 'rgba(124,95,160,0.10)', label: 'Subida de imágenes',    desc: 'Fotos directo desde tu dispositivo' },
                  { icon: Tags,       color: '#8B5E3C', bg: 'rgba(139,94,60,0.10)',  label: '4 categorías',          desc: 'Quesos · Cremas · Requesón · Calostros' },
                ].map(({ icon: Icon, color, bg, label, desc }, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 px-4 py-3"
                    style={{
                      borderRight: i % 2 === 0 ? '1px solid rgba(184,120,30,0.10)' : 'none',
                      borderBottom: i < 2 ? '1px solid rgba(184,120,30,0.10)' : 'none',
                    }}
                  >
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: bg }}>
                      <Icon size={13} style={{ color }} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-700 leading-none mb-0.5">{label}</p>
                      <p className="text-[10px] text-gray-400 leading-snug">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                className="rounded-2xl px-4 py-3.5 flex gap-3"
                style={{
                  background: 'linear-gradient(135deg, rgba(239,68,68,0.08), rgba(239,68,68,0.04))',
                  border: '1px solid rgba(239,68,68,0.25)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0 mt-1.5" />
                <p className="text-red-600 text-xs leading-relaxed font-medium">{error}</p>
              </div>
            )}

            {/* Botón Google */}
            <button
              onClick={handleGoogle}
              disabled={isGoogleLoading || isLoading}
              {...p3d('google')}
              className="w-full flex items-center justify-center gap-3 font-bold py-3.5 rounded-2xl text-sm transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed text-gray-700 dark:text-gray-200"
              style={{
                background: 'linear-gradient(135deg, #ffffff, #f8f8f6)',
                border: '1.5px solid rgba(0,0,0,0.08)',
                ...(pressed === 'google'
                  ? { transform: 'translateY(4px)', boxShadow: '0 2px 0 rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.06)' }
                  : { boxShadow: '0 7px 0 rgba(0,0,0,0.10), 0 12px 24px rgba(0,0,0,0.07)' }),
              }}
            >
              {isGoogleLoading ? <Spinner /> : <GoogleIcon />}
              {isGoogleLoading ? 'Abriendo Google...' : 'Continuar con Google'}
            </button>

            {/* Separador */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(184,120,30,0.20))' }} />
              <span
                className="text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full"
                style={{ color: '#B8781E', background: 'rgba(184,120,30,0.08)' }}
              >
                o
              </span>
              <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(184,120,30,0.20), transparent)' }} />
            </div>

            {/* Formulario email + pass */}
            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Correo */}
              <div className="group">
                <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest mb-1.5 text-gray-400 group-focus-within:text-cream-600 transition-colors">
                  <Mail size={10} />
                  Correo Electrónico
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(184,120,30,0.10)' }}>
                    <Mail size={13} style={{ color: '#B8781E' }} />
                  </div>
                  <input
                    type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@ejemplo.com" required
                    className="w-full pl-12 pr-4 py-3 text-sm rounded-xl text-gray-800 dark:text-white bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-cream-500 focus:ring-2 focus:ring-cream-200 dark:focus:ring-cream-900 transition placeholder-gray-400"
                    style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="group">
                <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest mb-1.5 text-gray-400 group-focus-within:text-cream-600 transition-colors">
                  <Lock size={10} />
                  Contraseña
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(90,117,72,0.10)' }}>
                    <Lock size={13} style={{ color: '#5A7548' }} />
                  </div>
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password} onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••" required
                    className="w-full pl-12 pr-11 py-3 text-sm rounded-xl text-gray-800 dark:text-white bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-cream-500 focus:ring-2 focus:ring-cream-200 dark:focus:ring-cream-900 transition placeholder-gray-400"
                    style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}
                  />
                  <button
                    type="button" onClick={() => setShowPass(p => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center rounded-lg transition-colors text-gray-400 hover:text-gray-600"
                  >
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {/* Botón submit */}
              <button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                {...p3d('submit')}
                className="w-full flex items-center justify-center gap-2.5 text-white font-extrabold py-4 rounded-2xl text-sm transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #E8C06A 0%, #C48A22 40%, #A06010 100%)',
                  ...(pressed === 'submit'
                    ? { transform: 'translateY(4px)', boxShadow: '0 2px 0 #7A4C10, 0 4px 12px rgba(184,120,30,0.25), inset 0 1px 0 rgba(255,255,255,0.15)' }
                    : { boxShadow: '0 7px 0 #7A4C10, 0 12px 28px rgba(184,120,30,0.40), inset 0 1px 0 rgba(255,255,255,0.20)' }),
                }}
              >
                {isLoading ? <Spinner /> : <ShieldCheck size={16} />}
                {isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                {!isLoading && <Sparkles size={14} className="opacity-70" />}
              </button>
            </form>

            {/* Separador footer */}
            <div className="h-px mx-4"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(184,120,30,0.18), transparent)' }} />

            {/* Footer */}
            <div className="flex items-center justify-between text-xs">
              <p className="text-gray-400">
                ¿Problemas? Contacta a{' '}
                <span className="font-black" style={{ color: '#B8781E' }}>dkt-devs</span>
              </p>
              <Link
                to="/"
                className="flex items-center gap-1 font-bold transition-all hover:gap-1.5"
                style={{ color: '#5A7548' }}
              >
                <Home size={12} />
                Inicio
              </Link>
            </div>
          </div>
        </div>

        {/* Sombra extra debajo de la tarjeta (ilusión 3D) */}
        <div
          className="absolute -bottom-3 left-6 right-6 h-6 rounded-b-3xl -z-10"
          style={{ background: 'rgba(184,120,30,0.20)', filter: 'blur(12px)' }}
        />
        <div
          className="absolute -bottom-7 left-10 right-10 h-6 rounded-b-3xl -z-20"
          style={{ background: 'rgba(184,120,30,0.10)', filter: 'blur(16px)' }}
        />
      </div>
    </div>
  );
}
