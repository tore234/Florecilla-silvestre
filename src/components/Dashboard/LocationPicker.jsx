import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Crosshair, Map, X } from 'lucide-react';

// Fix Leaflet marker icons en Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const DEFAULT_CENTER = { lat: 20.5888, lng: -100.3899 }; // Querétaro

function MapClickHandler({ onSelect }) {
  useMapEvents({
    click(e) {
      onSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

function MapPanner({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo([position.lat, position.lng], 15, { duration: 1 });
    }
  }, [position, map]);
  return null;
}

async function reverseGeocode(lat, lng) {
  const res = await fetch(
    `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
    { headers: { 'Accept-Language': 'es' } }
  );
  const data = await res.json();
  return data.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}

export default function LocationPicker({ direccion, lat, lng, onChange }) {
  const [showMap, setShowMap] = useState(false);
  const [loadingGeo, setLoadingGeo] = useState(false);
  const [loadingAddress, setLoadingAddress] = useState(false);

  const position = lat && lng ? { lat, lng } : null;
  const mapCenter = position || DEFAULT_CENTER;

  const applyLocation = async (newLat, newLng) => {
    setLoadingAddress(true);
    try {
      const address = await reverseGeocode(newLat, newLng);
      onChange({ direccion: address, lat: newLat, lng: newLng });
    } catch {
      onChange({ direccion: `${newLat.toFixed(6)}, ${newLng.toFixed(6)}`, lat: newLat, lng: newLng });
    } finally {
      setLoadingAddress(false);
    }
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Tu navegador no soporta geolocalización');
      return;
    }
    setLoadingGeo(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLoadingGeo(false);
        setShowMap(true);
        applyLocation(coords.latitude, coords.longitude);
      },
      () => {
        setLoadingGeo(false);
        alert('No se pudo obtener la ubicación. Verifica los permisos del navegador.');
      },
      { timeout: 10000 }
    );
  };

  const handleMapClick = (newLat, newLng) => {
    applyLocation(newLat, newLng);
  };

  const handleClearLocation = () => {
    onChange({ direccion: '', lat: null, lng: null });
  };

  return (
    <div className="mb-4">
      <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        <MapPin size={16} className="mr-2" /> Dirección
      </label>

      {/* Input de dirección */}
      <div className="relative">
        <input
          type="text"
          value={direccion}
          onChange={(e) => onChange({ direccion: e.target.value, lat, lng })}
          placeholder="Escribe o selecciona en el mapa"
          className="w-full px-3 py-2 pr-8 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-white dark:bg-gray-700 focus:ring-2 focus:ring-cream-500 focus:border-transparent"
        />
        {(direccion || position) && (
          <button
            type="button"
            onClick={handleClearLocation}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {loadingAddress && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Obteniendo dirección...</p>
      )}

      {position && (
        <p className="text-xs text-green-600 dark:text-green-400 mt-1">
          Coordenadas: {lat.toFixed(5)}, {lng.toFixed(5)}
        </p>
      )}

      {/* Botones de acción */}
      <div className="flex gap-2 mt-2">
        <button
          type="button"
          onClick={handleGetCurrentLocation}
          disabled={loadingGeo}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-sage-50 hover:bg-sage-100 dark:bg-sage-900 dark:hover:bg-sage-800 text-sage-700 dark:text-sage-300 rounded-md border border-sage-300 dark:border-sage-600 transition-colors disabled:opacity-50"
        >
          <Crosshair size={13} />
          {loadingGeo ? 'Localizando...' : 'Mi ubicación actual'}
        </button>

        <button
          type="button"
          onClick={() => setShowMap(v => !v)}
          className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900 dark:hover:bg-blue-800 text-blue-700 dark:text-blue-300 rounded-md border border-blue-200 dark:border-blue-700 transition-colors"
        >
          <Map size={13} />
          {showMap ? 'Ocultar mapa' : 'Elegir en mapa'}
        </button>
      </div>

      {/* Mini mapa */}
      {showMap && (
        <div className="mt-3">
          <div
            className="rounded-lg overflow-hidden border border-gray-300 dark:border-gray-600"
            style={{ height: '220px' }}
          >
            <MapContainer
              center={[mapCenter.lat, mapCenter.lng]}
              zoom={14}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              />
              <MapClickHandler onSelect={handleMapClick} />
              <MapPanner position={position} />
              {position && <Marker position={[position.lat, position.lng]} />}
            </MapContainer>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Toca el mapa para colocar el marcador y obtener la dirección
          </p>
        </div>
      )}
    </div>
  );
}
