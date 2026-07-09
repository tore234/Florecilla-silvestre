import { useEffect, useState } from 'react';
import { X, ShoppingCart, Package, Tag, Star, Plus, Minus, MapPin, Crosshair, Map, CheckCircle2 } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { WHATSAPP_NUMBER, BUSINESS_NAME } from '../../config/contact';
import { orderService } from '../../services/orderService';

// Fix iconos de Leaflet en Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl:       'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl:     'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const DEFAULT_CENTER = [20.5888, -100.3899]; // Querétaro

function MapClickHandler({ onSelect }) {
  useMapEvents({ click: (e) => onSelect(e.latlng.lat, e.latlng.lng) });
  return null;
}

function MapFlyTo({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) map.flyTo(position, 16, { duration: 1 });
  }, [position, map]);
  return null;
}

async function reverseGeocode(lat, lng) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      { headers: { 'Accept-Language': 'es' } }
    );
    const data = await res.json();
    return data.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  } catch {
    return `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  }
}

function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [qty, setQty] = useState(1);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [loadingGeo, setLoadingGeo] = useState(false);
  const [loadingAddress, setLoadingAddress] = useState(false);
  const [location, setLocation] = useState(null); // { lat, lng, address }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const changeQty = (delta) => setQty(q => Math.min(product.stock, Math.max(1, q + delta)));
  const total = (product.precio * qty).toLocaleString('es-MX', { minimumFractionDigits: 2 });

  const applyLocation = async (lat, lng) => {
    setLoadingAddress(true);
    const address = await reverseGeocode(lat, lng);
    setLocation({ lat, lng, address });
    setLoadingAddress(false);
  };

  const handleGPS = () => {
    if (!navigator.geolocation) return alert('Tu navegador no soporta geolocalización');
    setLoadingGeo(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLoadingGeo(false);
        setShowMap(true);
        applyLocation(coords.latitude, coords.longitude);
      },
      () => {
        setLoadingGeo(false);
        alert('No se pudo obtener la ubicacion. Verifica los permisos del navegador.');
      },
      { timeout: 10000 }
    );
  };

  const handleMapClick = (lat, lng) => applyLocation(lat, lng);

  const handleWhatsApp = () => {
    orderService.logOrder({
      productId: product.id,
      productName: product.nombre,
      categoria: product.categoria,
      qty,
      precio: product.precio,
      location: location ? { lat: location.lat, lng: location.lng, address: location.address } : null,
    }).catch(() => {});

    const precioUnit = product.precio.toLocaleString('es-MX', { minimumFractionDigits: 2 });
    const linea = '--------------------------------';

    const lines = [
      `*${BUSINESS_NAME}*`,
      `_Pedido nuevo_`,
      linea,
      `Producto:  *${product.nombre}*`,
      `Cantidad:  *${qty}*`,
      `Precio:    $${precioUnit} c/u`,
      `*Total:    $${total}*`,
      linea,
    ];

    if (location) {
      lines.push(`Entrega:   ${location.address}`);
      lines.push(`Mapa:      https://maps.google.com/?q=${location.lat},${location.lng}`);
      lines.push(linea);
    }

    lines.push(`Hola, me gustaria ordenar este producto. Pueden confirmar disponibilidad y coordinar la entrega? Gracias!`);

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const stockColor =
    product.stock > 10 ? 'text-green-600 bg-green-50 dark:bg-green-900/30 dark:text-green-400'
    : product.stock > 0 ? 'text-amber-600 bg-amber-50 dark:bg-amber-900/30 dark:text-amber-400'
    : 'text-red-600 bg-red-50 dark:bg-red-900/30 dark:text-red-400';

  const mapPosition = location ? [location.lat, location.lng] : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-sm" />

      <div
        className="relative z-10 bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-2xl max-h-[92vh] overflow-hidden flex flex-col animate-[modalIn_0.22s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white p-2 rounded-full shadow-md transition-all hover:scale-110"
        >
          <X size={18} />
        </button>

        <div className="flex flex-col md:flex-row overflow-y-auto">

          {/* ── Imagen ── */}
          <div className="relative md:w-5/12 flex-shrink-0 bg-cream-50 dark:bg-gray-800 flex items-center justify-center min-h-56">
            <img
              src={product.rutaImagen}
              alt={product.nombre}
              className="w-full h-64 md:h-full object-cover"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/400x400/EDD9B0/B8781E?text=Producto'; }}
            />
            <span className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-cream-700 dark:text-cream-400 text-xs font-bold px-3 py-1.5 rounded-full shadow">
              {product.categoria}
            </span>
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-gray-900/50 flex items-center justify-center">
                <span className="bg-white font-bold px-5 py-2 rounded-full text-sm shadow text-gray-800">Agotado</span>
              </div>
            )}
          </div>

          {/* ── Detalles ── */}
          <div className="flex flex-col flex-1 p-6 md:p-7 overflow-y-auto">

            <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-1 leading-tight pr-8">
              {product.nombre}
            </h2>

            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
              ))}
              <span className="text-xs text-gray-400 ml-1">Artesanal</span>
            </div>

            <div className="flex items-end gap-2 mb-4">
              <span className="text-3xl font-extrabold text-cream-600 dark:text-cream-400">
                ${product.precio.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-sm text-gray-400 mb-1">MXN / pieza</span>
            </div>

            {product.descripcion && (
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                {product.descripcion}
              </p>
            )}

            {/* Info chips */}
            <div className="grid grid-cols-2 gap-2.5 mb-5">
              <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-xl p-3">
                <Tag size={14} className="text-cream-600 dark:text-cream-400 flex-shrink-0" />
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wide">Categoría</p>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{product.categoria}</p>
                </div>
              </div>
              <div className={`flex items-center gap-2 rounded-xl p-3 ${stockColor}`}>
                <Package size={14} className="flex-shrink-0" />
                <div>
                  <p className="text-[10px] uppercase tracking-wide opacity-70">Disponibles</p>
                  <p className="text-sm font-semibold">
                    {product.stock > 0 ? `${product.stock} piezas` : 'Sin stock'}
                  </p>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {['🐄 Leche natural', '🌿 Sin conservadores', '🤝 Hecho a mano'].map(b => (
                <span key={b} className="text-xs bg-sage-50 dark:bg-sage-900/30 text-sage-700 dark:text-sage-400 border border-sage-200 dark:border-sage-700 px-2.5 py-1 rounded-full font-medium">
                  {b}
                </span>
              ))}
            </div>

            {/* ── Cantidad ── */}
            {product.stock > 0 && (
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-4 mb-4">
                <p className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-3">Cantidad</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button onClick={() => changeQty(-1)} disabled={qty <= 1}
                      className="w-9 h-9 rounded-full border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:border-cream-400 hover:text-cream-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                      <Minus size={14} />
                    </button>
                    <span className="text-xl font-extrabold text-gray-900 dark:text-white w-8 text-center">{qty}</span>
                    <button onClick={() => changeQty(1)} disabled={qty >= product.stock}
                      className="w-9 h-9 rounded-full border-2 border-gray-200 dark:border-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:border-cream-400 hover:text-cream-600 disabled:opacity-30 disabled:cursor-not-allowed transition-all">
                      <Plus size={14} />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">Total</p>
                    <p className="text-xl font-extrabold text-cream-600 dark:text-cream-400">${total}</p>
                  </div>
                </div>
              </div>
            )}

            {/* ── Ubicación de entrega (opcional) ── */}
            {product.stock > 0 && (
              <div className="mb-4">
                {/* Cabecera toggle */}
                <button
                  onClick={() => setShowLocationPicker(v => !v)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border-2 transition-all duration-200 ${
                    location
                      ? 'border-sage-400 bg-sage-50 dark:bg-sage-900/20 dark:border-sage-600'
                      : 'border-dashed border-gray-300 dark:border-gray-600 hover:border-sage-400 hover:bg-sage-50/50 dark:hover:bg-sage-900/10'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {location
                      ? <CheckCircle2 size={16} className="text-sage-600 dark:text-sage-400" />
                      : <MapPin size={16} className="text-gray-400" />
                    }
                    <span className={`text-sm font-semibold ${location ? 'text-sage-700 dark:text-sage-400' : 'text-gray-500 dark:text-gray-400'}`}>
                      {location ? 'Ubicacion de entrega lista' : 'Agregar ubicacion de entrega'}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">
                    {showLocationPicker ? 'Ocultar' : location ? 'Cambiar' : 'Opcional'}
                  </span>
                </button>

                {/* Panel expandible */}
                {showLocationPicker && (
                  <div className="mt-3 space-y-3">

                    {/* Dirección detectada */}
                    {loadingAddress && (
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 px-1">
                        <div className="w-3 h-3 border-2 border-sage-400 border-t-transparent rounded-full animate-spin" />
                        Obteniendo dirección...
                      </div>
                    )}
                    {location && !loadingAddress && (
                      <div className="bg-sage-50 dark:bg-sage-900/20 border border-sage-200 dark:border-sage-700 rounded-xl px-3 py-2.5 flex items-start gap-2">
                        <MapPin size={13} className="text-sage-600 dark:text-sage-400 mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-sage-800 dark:text-sage-300 leading-relaxed">{location.address}</p>
                      </div>
                    )}

                    {/* Botones de acción */}
                    <div className="flex gap-2">
                      <button
                        onClick={handleGPS}
                        disabled={loadingGeo}
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs px-3 py-2.5 bg-sage-600 hover:bg-sage-700 text-white rounded-xl font-semibold transition-all active:scale-95 disabled:opacity-50"
                      >
                        <Crosshair size={13} />
                        {loadingGeo ? 'Localizando...' : 'Mi ubicacion actual'}
                      </button>
                      <button
                        onClick={() => setShowMap(v => !v)}
                        className="flex-1 flex items-center justify-center gap-1.5 text-xs px-3 py-2.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700 rounded-xl font-semibold transition-all"
                      >
                        <Map size={13} />
                        {showMap ? 'Ocultar mapa' : 'Elegir en mapa'}
                      </button>
                    </div>

                    {/* Mini mapa */}
                    {showMap && (
                      <div className="rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm" style={{ height: 200 }}>
                        <MapContainer
                          center={mapPosition || DEFAULT_CENTER}
                          zoom={14}
                          style={{ height: '100%', width: '100%' }}
                        >
                          <TileLayer
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                          />
                          <MapClickHandler onSelect={handleMapClick} />
                          <MapFlyTo position={mapPosition} />
                          {mapPosition && <Marker position={mapPosition} />}
                        </MapContainer>
                      </div>
                    )}
                    {showMap && (
                      <p className="text-[11px] text-gray-400 dark:text-gray-500 text-center">
                        Toca el mapa para colocar el pin en tu direccion de entrega
                      </p>
                    )}

                    {/* Quitar ubicación */}
                    {location && (
                      <button
                        onClick={() => { setLocation(null); setShowMap(false); }}
                        className="text-xs text-red-400 hover:text-red-600 transition w-full text-center"
                      >
                        Quitar ubicacion
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* ── Botones ── */}
            <div className="flex flex-col gap-2 mt-auto">
              <button
                onClick={handleWhatsApp}
                disabled={product.stock === 0}
                className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2.5 transition-all active:scale-95 ${
                  product.stock > 0
                    ? 'bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-lg shadow-green-200 dark:shadow-green-900 hover:shadow-xl'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                }`}
              >
                <WhatsAppIcon size={18} />
                {product.stock > 0
                  ? location ? 'Pedir por WhatsApp (con ubicacion)' : 'Pedir por WhatsApp'
                  : 'No disponible'}
              </button>

              <div className="flex gap-2">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 px-3 border-2 border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:border-gray-300 rounded-xl font-semibold text-sm transition-all"
                >
                  Cerrar
                </button>
                <button
                  onClick={() => { onAddToCart(qty); onClose(); }}
                  disabled={product.stock === 0}
                  className={`flex-[2] py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 ${
                    product.stock > 0
                      ? 'bg-cream-600 hover:bg-cream-700 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart size={15} />
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
