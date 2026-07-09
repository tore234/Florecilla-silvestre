import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  X, ImageOff, UploadCloud, Link2, Loader2,
  CheckCircle2, Trash2, Home, Package, Tag,
  DollarSign, Layers, AlignLeft, ChevronRight,
  Sparkles, ShieldCheck, Camera,
} from 'lucide-react';

const CATEGORIAS = ['Quesos', 'Cremas', 'Requesón', 'Calostros'];

const CAT_META = {
  Quesos:   { emoji: '🧀', color: '#B8781E' },
  Cremas:   { emoji: '🥛', color: '#5A7548' },
  Requesón: { emoji: '🍶', color: '#8B5E3C' },
  Calostros:{ emoji: '✨', color: '#7C5FA0' },
};

/* ── Estilos base ──────────────────────────────────── */
const inputBase =
  'w-full py-3 pr-4 text-sm text-gray-800 dark:text-white bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700/80 rounded-xl focus:outline-none focus:border-cream-500 focus:ring-2 focus:ring-cream-200 dark:focus:ring-cream-900/50 transition-all placeholder-gray-400 dark:placeholder-gray-500';

/* ── Field con ícono prefijo ─────────────────────────── */
const Field = ({ label, icon: Icon, error, iconColor = '#B8781E', children }) => (
  <div className="group">
    <label className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest mb-1.5 text-gray-400 dark:text-gray-500 group-focus-within:text-cream-600 dark:group-focus-within:text-cream-400 transition-colors">
      <Icon size={10} />
      {label}
    </label>
    {children}
    {error && (
      <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
        <span className="w-1 h-1 rounded-full bg-red-500 inline-block" />
        {error}
      </p>
    )}
  </div>
);

/* ── Input con ícono integrado ─────────────────────── */
const IconInput = ({ icon: Icon, iconColor, error, children }) => (
  <div className="relative">
    <div
      className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg flex items-center justify-center"
      style={{ background: `${iconColor}20` }}
    >
      <Icon size={12} style={{ color: iconColor }} />
    </div>
    {children}
  </div>
);

export default function ProductForm({ product, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(
    product || { nombre: '', categoria: 'Quesos', precio: 0, stock: 0, rutaImagen: '', descripcion: '' }
  );
  const [errors, setErrors]         = useState({});
  const [imgMode, setImgMode]       = useState('upload');
  const [imgError, setImgError]     = useState(false);
  const [uploading, setUploading]   = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess]   = useState(false);
  const [uploadError, setUploadError]       = useState('');
  const [dragOver, setDragOver]     = useState(false);
  const [pressed, setPressed]       = useState('');
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(p => ({
      ...p,
      [name]: name === 'precio' || name === 'stock' ? parseFloat(value) || 0 : value,
    }));
    if (name === 'rutaImagen') { setImgError(false); setUploadSuccess(false); }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { setUploadError('Solo se permiten imágenes.'); return; }
    if (file.size > 5 * 1024 * 1024) { setUploadError('Máximo 5 MB.'); return; }
    setUploadError(''); setUploading(true); setUploadProgress(0); setUploadSuccess(false);
    const reader = new FileReader();
    reader.onprogress = (ev) => {
      if (ev.lengthComputable) setUploadProgress(Math.round((ev.loaded / ev.total) * 100));
    };
    reader.onload = (ev) => {
      setFormData(p => ({ ...p, rutaImagen: ev.target.result }));
      setImgError(false); setUploadSuccess(true); setUploading(false); setUploadProgress(100);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.onerror = () => { setUploadError('Error al leer la imagen.'); setUploading(false); };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect({ target: { files: [file] } });
  };

  const clearImage = () => {
    setFormData(p => ({ ...p, rutaImagen: '' }));
    setImgError(false); setUploadSuccess(false); setUploadError('');
  };

  const validate = () => {
    const e = {};
    if (!formData.nombre.trim()) e.nombre = 'El nombre es requerido';
    if (formData.precio < 0)     e.precio = 'Debe ser positivo';
    if (formData.stock < 0)      e.stock  = 'Debe ser positivo';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => { e.preventDefault(); if (validate()) onSubmit(formData); };
  const hasImage = formData.rutaImagen && formData.rutaImagen.trim() !== '';
  const catInfo  = CAT_META[formData.categoria] || CAT_META.Quesos;

  /* ── helper 3D press ── */
  const btn3d = (id, upShadow, downShadow) => ({
    style: pressed === id
      ? { transform: 'translateY(4px)', boxShadow: downShadow }
      : { boxShadow: upShadow },
    onMouseDown: () => setPressed(id),
    onMouseUp:   () => setPressed(''),
    onMouseLeave:() => setPressed(''),
  });

  return (
    <div style={{ perspective: '1400px' }}>
      <div
        className="relative bg-white dark:bg-gray-900 rounded-3xl overflow-hidden"
        style={{
          transform: 'rotateX(0.8deg)',
          transformStyle: 'preserve-3d',
          boxShadow: [
            '0 2px 0 rgba(184,120,30,0.20)',
            '0 6px 0 rgba(184,120,30,0.12)',
            '0 14px 0 rgba(184,120,30,0.06)',
            '0 30px 60px -10px rgba(184,120,30,0.35)',
            '0 50px 100px -20px rgba(0,0,0,0.25)',
          ].join(', '),
        }}
      >

        {/* ══════════════ HEADER ══════════════ */}
        <div
          className="relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #E8C06A 0%, #C48A22 30%, #A06010 65%, #7A3A18 100%)' }}
        >
          {/* Capas de profundidad */}
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at 80% 20%, rgba(255,220,100,0.25) 0%, transparent 60%)' }} />
          <div className="absolute inset-0"
            style={{ background: 'radial-gradient(ellipse at 10% 80%, rgba(120,50,10,0.40) 0%, transparent 50%)' }} />

          {/* Patrón hexagonal sutil */}
          <div className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 2l16 9v18L20 38 4 29V11z' fill='none' stroke='white' stroke-width='1'/%3E%3C/svg%3E")`,
              backgroundSize: '40px 40px',
            }} />

          {/* Blobs */}
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />
          <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />
          <div className="absolute top-8 left-1/2 w-32 h-32 rounded-full opacity-[0.05]"
            style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />

          {/* Contenido header */}
          <div className="relative px-8 pt-8 pb-6">

            {/* Fila superior: marca + botones */}
            <div className="flex items-start justify-between mb-6">

              {/* Logo + marca */}
              <div className="flex items-center gap-4">
                {/* Logo badge 3D */}
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 relative"
                  style={{
                    background: 'linear-gradient(145deg, rgba(255,255,255,0.30), rgba(255,255,255,0.10))',
                    boxShadow: [
                      '0 6px 0 rgba(0,0,0,0.18)',
                      '0 10px 25px rgba(0,0,0,0.20)',
                      'inset 0 1px 0 rgba(255,255,255,0.40)',
                      'inset 0 -1px 0 rgba(0,0,0,0.10)',
                    ].join(', '),
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  🌸
                  {/* Brillo esquina */}
                  <div className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full opacity-60"
                    style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }} />
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldCheck size={11} className="text-white/60" />
                    <span className="text-white/60 text-[10px] font-black uppercase tracking-[0.2em]">
                      Panel de Administración
                    </span>
                  </div>
                  <h1 className="text-white text-2xl font-black leading-tight tracking-tight"
                    style={{ textShadow: '0 2px 12px rgba(0,0,0,0.25)' }}>
                    Florecilla Silvestre
                  </h1>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Sparkles size={11} className="text-amber-200/80" />
                    <p className="text-amber-200/80 text-xs font-medium">
                      Quesos artesanales · Del campo a tu mesa
                    </p>
                  </div>
                </div>
              </div>

              {/* Botones derecha */}
              <div className="flex items-center gap-2">
                <Link
                  to="/"
                  className="group flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 rounded-xl transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.14)',
                    color: 'rgba(255,255,255,0.90)',
                    boxShadow: '0 3px 0 rgba(0,0,0,0.18), 0 6px 16px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.24)';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.14)';
                    e.currentTarget.style.transform = '';
                  }}
                >
                  <Home size={13} />
                  <span>Inicio</span>
                  <ChevronRight size={11} className="opacity-60 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                {onCancel && (
                  <button
                    type="button"
                    onClick={onCancel}
                    className="w-9 h-9 flex items-center justify-center rounded-xl transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.10)',
                      color: 'rgba(255,255,255,0.75)',
                      boxShadow: '0 3px 0 rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.15)',
                      border: '1px solid rgba(255,255,255,0.12)',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.45)'; e.currentTarget.style.color = '#fff'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.10)'; e.currentTarget.style.color = 'rgba(255,255,255,0.75)'; }}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </div>

            {/* Píldora acción */}
            <div className="flex items-center gap-3">
              <div
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-2xl"
                style={{
                  background: 'rgba(0,0,0,0.20)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.10)',
                }}
              >
                <span className="text-xl">{catInfo.emoji}</span>
                <div>
                  <p className="text-white/50 text-[9px] font-black uppercase tracking-widest leading-none mb-0.5">
                    {product ? 'Modificando' : 'Registrando'}
                  </p>
                  <p className="text-white font-extrabold text-sm leading-none">
                    {product ? 'Editar Producto' : 'Nuevo Producto'}
                  </p>
                </div>
                {product && (
                  <span className="text-white/30 text-[10px] font-mono ml-2">
                    #{product.id?.slice(0, 8)}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Borde arcoíris */}
          <div className="h-[3px]"
            style={{ background: 'linear-gradient(90deg, #F0C060 0%, #5A7548 40%, #B8781E 70%, #7C5FA0 100%)' }} />
        </div>

        {/* ══════════════ CUERPO ══════════════ */}
        <form onSubmit={handleSubmit}>
          <div className="p-7 grid md:grid-cols-2 gap-6">

            {/* ── Col izq: datos ── */}
            <div className="space-y-1">
              {/* Sección header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #E8C06A, #B8781E)',
                    boxShadow: '0 4px 0 rgba(120,80,10,0.30), 0 6px 14px rgba(184,120,30,0.30)',
                  }}
                >
                  <Package size={15} className="text-white" />
                </div>
                <div>
                  <p className="font-black text-gray-800 dark:text-gray-100 text-sm leading-none">
                    Información del Producto
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                    Completa los detalles del artículo
                  </p>
                </div>
              </div>

              {/* Card interna */}
              <div
                className="rounded-2xl p-5 space-y-4"
                style={{
                  background: 'linear-gradient(160deg, #fafaf9 0%, #f5f0ea 100%)',
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.04), 0 1px 0 rgba(255,255,255,0.8)',
                  border: '1px solid rgba(184,120,30,0.10)',
                }}
              >
                {/* Nombre */}
                <Field label="Nombre del Producto" icon={Tag} error={errors.nombre}>
                  <IconInput icon={Tag} iconColor="#B8781E">
                    <input
                      type="text" name="nombre" value={formData.nombre}
                      onChange={handleChange} placeholder="Queso Fresco Artesanal 500g"
                      className={`${inputBase} pl-11`}
                      style={{
                        boxShadow: errors.nombre
                          ? 'inset 0 2px 6px rgba(239,68,68,0.12)'
                          : 'inset 0 2px 6px rgba(0,0,0,0.04)',
                      }}
                    />
                  </IconInput>
                </Field>

                {/* Categoría */}
                <Field label="Categoría" icon={Layers} error={errors.categoria}>
                  <div className="relative">
                    <div
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-base leading-none pointer-events-none"
                    >
                      {catInfo.emoji}
                    </div>
                    <select
                      name="categoria" value={formData.categoria} onChange={handleChange}
                      className={`${inputBase} pl-10 cursor-pointer`}
                      style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}
                    >
                      {CATEGORIAS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  {/* Pills de categoría */}
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    {CATEGORIAS.map((c) => {
                      const meta = CAT_META[c];
                      const active = formData.categoria === c;
                      return (
                        <button
                          key={c} type="button"
                          onClick={() => setFormData(p => ({ ...p, categoria: c }))}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-all"
                          style={{
                            background: active ? `${meta.color}20` : 'rgba(0,0,0,0.04)',
                            color: active ? meta.color : '#9ca3af',
                            border: `1.5px solid ${active ? meta.color + '40' : 'transparent'}`,
                            boxShadow: active ? `0 2px 8px ${meta.color}20` : 'none',
                          }}
                        >
                          {meta.emoji} {c}
                        </button>
                      );
                    })}
                  </div>
                </Field>

                {/* Precio + Stock */}
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Precio $" icon={DollarSign} error={errors.precio}>
                    <IconInput icon={DollarSign} iconColor="#5A7548">
                      <input
                        type="number" name="precio" value={formData.precio}
                        onChange={handleChange} step="0.01" min="0"
                        className={`${inputBase} pl-11`}
                        style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}
                      />
                    </IconInput>
                  </Field>
                  <Field label="Stock" icon={Package} error={errors.stock}>
                    <IconInput icon={Package} iconColor="#7C5FA0">
                      <input
                        type="number" name="stock" value={formData.stock}
                        onChange={handleChange} min="0"
                        className={`${inputBase} pl-11`}
                        style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}
                      />
                    </IconInput>
                  </Field>
                </div>

                {/* Descripción */}
                <Field label="Descripción" icon={AlignLeft}>
                  <textarea
                    name="descripcion" value={formData.descripcion} onChange={handleChange}
                    placeholder="Describe el producto: ingredientes, presentación, peso, características especiales..."
                    rows="4"
                    className={`${inputBase} px-4 resize-none`}
                    style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}
                  />
                </Field>
              </div>
            </div>

            {/* ── Col der: imagen ── */}
            <div className="space-y-1">
              {/* Sección header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #84A87E, #5A7548)',
                    boxShadow: '0 4px 0 rgba(40,80,30,0.25), 0 6px 14px rgba(90,117,72,0.30)',
                  }}
                >
                  <Camera size={15} className="text-white" />
                </div>
                <div>
                  <p className="font-black text-gray-800 dark:text-gray-100 text-sm leading-none">
                    Imagen del Producto
                  </p>
                  <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                    JPG, PNG, WEBP · máx. 5 MB
                  </p>
                </div>
              </div>

              {/* Card interna */}
              <div
                className="rounded-2xl p-5 flex flex-col gap-4"
                style={{
                  background: 'linear-gradient(160deg, #fafaf9 0%, #f0f5ee 100%)',
                  boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.04), 0 1px 0 rgba(255,255,255,0.8)',
                  border: '1px solid rgba(90,117,72,0.10)',
                }}
              >
                {/* Tabs */}
                <div
                  className="flex rounded-xl overflow-hidden p-0.5 gap-0.5"
                  style={{ background: 'rgba(0,0,0,0.05)', boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.08)' }}
                >
                  {[['upload', UploadCloud, 'Subir desde dispositivo'], ['url', Link2, 'URL externa']].map(([mode, Icon, label]) => (
                    <button
                      key={mode} type="button" onClick={() => setImgMode(mode)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold rounded-xl transition-all"
                      style={imgMode === mode
                        ? {
                          background: 'linear-gradient(135deg, #C48A22, #A06010)',
                          color: '#fff',
                          boxShadow: '0 2px 8px rgba(160,96,16,0.40), inset 0 1px 0 rgba(255,255,255,0.15)',
                        }
                        : { color: '#9ca3af' }}
                    >
                      <Icon size={12} />
                      {mode === 'upload' ? 'Subir' : 'URL'}
                    </button>
                  ))}
                </div>

                {/* Zona de subida */}
                {imgMode === 'upload' && (
                  <>
                    <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleFileSelect} />
                    <div
                      onClick={() => !uploading && fileInputRef.current?.click()}
                      onDrop={handleDrop}
                      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                      onDragLeave={() => setDragOver(false)}
                      className="rounded-2xl p-6 text-center cursor-pointer transition-all select-none"
                      style={{
                        border: `2px dashed ${dragOver ? '#B8781E' : uploading ? '#D4A850' : '#d1d5db'}`,
                        background: dragOver
                          ? 'rgba(184,120,30,0.06)'
                          : uploading
                          ? 'rgba(212,168,80,0.04)'
                          : 'rgba(255,255,255,0.6)',
                        boxShadow: dragOver
                          ? 'inset 0 2px 16px rgba(184,120,30,0.10), 0 0 0 4px rgba(184,120,30,0.08)'
                          : 'none',
                        transform: dragOver ? 'scale(1.01)' : 'scale(1)',
                      }}
                    >
                      {uploading ? (
                        <div className="space-y-3">
                          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto"
                            style={{ background: 'rgba(184,120,30,0.12)' }}>
                            <Loader2 size={24} className="animate-spin" style={{ color: '#B8781E' }} />
                          </div>
                          <div>
                            <p className="text-sm font-extrabold" style={{ color: '#B8781E' }}>
                              Procesando imagen… {uploadProgress}%
                            </p>
                            <p className="text-xs text-gray-400 mt-0.5">Por favor espera</p>
                          </div>
                          <div className="w-full rounded-full overflow-hidden h-3 mx-auto max-w-xs"
                            style={{ background: 'rgba(184,120,30,0.12)' }}>
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${uploadProgress}%`,
                                background: 'linear-gradient(90deg, #E8C06A, #B8781E, #A06010)',
                                boxShadow: '0 0 10px rgba(184,120,30,0.50)',
                              }}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div
                            className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto"
                            style={{
                              background: 'linear-gradient(135deg, #F5EDDA, #EDD9B0)',
                              boxShadow: '0 4px 0 rgba(184,120,30,0.20), 0 8px 20px rgba(184,120,30,0.15)',
                            }}
                          >
                            <UploadCloud size={24} style={{ color: '#B8781E' }} />
                          </div>
                          <p className="font-bold text-gray-600 dark:text-gray-300 text-sm">
                            {dragOver ? '¡Suelta la imagen aquí!' : 'Arrastra o haz clic para subir'}
                          </p>
                          <p className="text-xs text-gray-400 dark:text-gray-500">
                            JPG · PNG · WEBP · máx. 5 MB
                          </p>
                        </div>
                      )}
                    </div>
                    {uploadError && (
                      <p className="text-red-500 text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
                        {uploadError}
                      </p>
                    )}
                  </>
                )}

                {/* Modo URL */}
                {imgMode === 'url' && (
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-lg flex items-center justify-center"
                      style={{ background: '#5A754820' }}>
                      <Link2 size={12} style={{ color: '#5A7548' }} />
                    </div>
                    <input
                      type="text" name="rutaImagen" value={formData.rutaImagen}
                      onChange={handleChange}
                      placeholder="https://ejemplo.com/imagen.jpg"
                      className={`${inputBase} pl-11`}
                      style={{ boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.04)' }}
                    />
                  </div>
                )}

                {/* Preview */}
                <div
                  className="rounded-2xl overflow-hidden relative flex-shrink-0"
                  style={{
                    aspectRatio: '16/10',
                    background: hasImage && !imgError
                      ? '#000'
                      : 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
                    border: `2px solid ${hasImage && !imgError ? 'rgba(184,120,30,0.25)' : '#f3f4f6'}`,
                    boxShadow: hasImage && !imgError
                      ? '0 8px 32px rgba(0,0,0,0.16), 0 0 0 4px rgba(184,120,30,0.10)'
                      : 'inset 0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  {hasImage && !imgError ? (
                    <>
                      <img
                        src={formData.rutaImagen} alt="Preview"
                        className="w-full h-full object-cover"
                        onError={() => setImgError(true)}
                      />
                      {/* Overlay gradiente siempre visible abajo */}
                      <div className="absolute inset-0"
                        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 50%)' }} />
                      {/* Botón quitar */}
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                        <span className="text-white/80 text-xs font-bold flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="text-green-400" />
                          Vista previa
                        </span>
                        <button
                          type="button" onClick={clearImage}
                          className="flex items-center gap-1.5 text-xs font-bold text-white px-3 py-1.5 rounded-lg transition-all hover:scale-105"
                          style={{
                            background: 'rgba(239,68,68,0.85)',
                            backdropFilter: 'blur(8px)',
                            boxShadow: '0 2px 8px rgba(239,68,68,0.40)',
                          }}
                        >
                          <Trash2 size={11} /> Quitar
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
                        style={{ background: 'linear-gradient(135deg, #f0f0ef, #e8e8e6)' }}>
                        {imgError
                          ? <ImageOff size={22} className="text-gray-300" />
                          : <Camera size={22} className="text-gray-300" />
                        }
                      </div>
                      <p className="text-xs text-gray-400 font-medium">
                        {imgError ? 'URL inválida o imagen no disponible' : 'La vista previa aparecerá aquí'}
                      </p>
                    </div>
                  )}
                </div>

                {/* Badge éxito */}
                {uploadSuccess && (
                  <div
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl"
                    style={{
                      background: 'linear-gradient(135deg, rgba(90,117,72,0.10), rgba(90,117,72,0.05))',
                      border: '1px solid rgba(90,117,72,0.20)',
                    }}
                  >
                    <CheckCircle2 size={15} style={{ color: '#5A7548' }} />
                    <div>
                      <p className="text-xs font-bold" style={{ color: '#5A7548' }}>
                        Imagen cargada exitosamente
                      </p>
                      <p className="text-[10px] text-gray-400">Lista para guardar con el producto</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Separador decorativo */}
          <div className="mx-7 mb-5 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(184,120,30,0.20), transparent)' }} />

          {/* ══════════════ FOOTER BOTONES ══════════════ */}
          <div className="px-7 pb-7 flex flex-col sm:flex-row gap-3">

            {/* Botón principal */}
            <button
              type="submit"
              disabled={uploading}
              className="flex-1 flex items-center justify-center gap-2.5 text-white font-extrabold py-4 px-6 rounded-2xl text-sm transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              {...btn3d(
                'submit',
                '0 7px 0 #7A4C10, 0 12px 28px rgba(184,120,30,0.40), inset 0 1px 0 rgba(255,255,255,0.20)',
                '0 2px 0 #7A4C10, 0 4px 12px rgba(184,120,30,0.25), inset 0 1px 0 rgba(255,255,255,0.15)',
              )}
              style={{
                background: 'linear-gradient(135deg, #E8C06A 0%, #C48A22 40%, #A06010 100%)',
                ...(pressed === 'submit'
                  ? { transform: 'translateY(4px)', boxShadow: '0 2px 0 #7A4C10, 0 4px 12px rgba(184,120,30,0.25)' }
                  : { boxShadow: '0 7px 0 #7A4C10, 0 12px 28px rgba(184,120,30,0.40), inset 0 1px 0 rgba(255,255,255,0.20)' }),
              }}
            >
              <span className="text-base">{catInfo.emoji}</span>
              {product ? 'Actualizar Producto' : 'Crear Producto'}
              <Sparkles size={14} className="opacity-80" />
            </button>

            {/* Botón cancelar */}
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="flex items-center justify-center gap-2 font-bold py-4 px-6 rounded-2xl text-sm transition-all duration-150 text-gray-600 dark:text-gray-300"
                style={pressed === 'cancel'
                  ? { transform: 'translateY(4px)', boxShadow: '0 2px 0 #b0b4bb, 0 4px 10px rgba(0,0,0,0.06)', background: 'linear-gradient(135deg, #e5e7eb, #d1d5db)' }
                  : { boxShadow: '0 7px 0 #b0b4bb, 0 12px 24px rgba(0,0,0,0.08)', background: 'linear-gradient(135deg, #f9fafb, #e5e7eb)' }}
                onMouseDown={() => setPressed('cancel')}
                onMouseUp={() => setPressed('')}
                onMouseLeave={() => setPressed('')}
              >
                <X size={15} />
                Cancelar
              </button>
            )}

            {/* Botón Home */}
            <Link
              to="/"
              className="flex items-center justify-center gap-2 font-bold py-4 px-6 rounded-2xl text-sm text-white transition-all duration-150"
              style={pressed === 'home'
                ? { transform: 'translateY(4px)', boxShadow: '0 2px 0 #283820, 0 4px 10px rgba(90,117,72,0.20)', background: 'linear-gradient(135deg, #6B8C5A, #496038)' }
                : { boxShadow: '0 7px 0 #283820, 0 12px 24px rgba(90,117,72,0.30)', background: 'linear-gradient(135deg, #84A87E, #5A7548)' }}
              onMouseDown={() => setPressed('home')}
              onMouseUp={() => setPressed('')}
              onMouseLeave={() => setPressed('')}
            >
              <Home size={15} />
              Inicio
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
