import { useState } from 'react';
import { Edit2, Trash2, Search, X, Plus, Minus, PackagePlus, Check } from 'lucide-react';
import { productService } from '../../services/productService';

const CATEGORIAS = ['Todas', 'Quesos', 'Cremas', 'Requesón', 'Calostros'];

/* ── Inline stock refill ── */
function StockCell({ product }) {
  const [mode,    setMode]    = useState(false);  // false = badge, true = editor
  const [addQty,  setAddQty]  = useState(1);
  const [saving,  setSaving]  = useState(false);

  const stockColor =
    product.stock === 0      ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
    : product.stock <= 5     ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
    : product.stock <= 10    ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                             : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';

  const handleSave = async () => {
    if (addQty <= 0) return;
    setSaving(true);
    try {
      await productService.refillStock(product.id, addQty);
      setMode(false);
      setAddQty(1);
    } catch {
      /* silencio */
    } finally {
      setSaving(false);
    }
  };

  if (mode) {
    return (
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => setAddQty(q => Math.max(1, q - 1))}
          className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 transition"
        >
          <Minus size={10} />
        </button>
        <input
          type="number"
          min={1}
          value={addQty}
          onChange={e => setAddQty(Math.max(1, parseInt(e.target.value) || 1))}
          className="w-14 text-center text-sm font-bold border border-cream-300 dark:border-cream-700 rounded-lg py-0.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cream-400"
        />
        <button
          onClick={() => setAddQty(q => q + 1)}
          className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 flex items-center justify-center hover:bg-gray-200 transition"
        >
          <Plus size={10} />
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="w-6 h-6 rounded-lg bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition disabled:opacity-50"
        >
          {saving ? <span className="w-3 h-3 border border-white/50 border-t-white rounded-full animate-spin" /> : <Check size={11} />}
        </button>
        <button
          onClick={() => { setMode(false); setAddQty(1); }}
          className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-500 flex items-center justify-center hover:bg-gray-200 transition"
        >
          <X size={10} />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${stockColor}`}>
        {product.stock === 0 ? 'Agotado' : product.stock}
      </span>
      <button
        onClick={() => setMode(true)}
        title="Rellenar stock"
        className="opacity-0 group-hover:opacity-100 transition p-1 rounded-lg bg-cream-100 dark:bg-cream-900/30 text-cream-600 dark:text-cream-400 hover:bg-cream-200 dark:hover:bg-cream-800"
      >
        <PackagePlus size={13} />
      </button>
    </div>
  );
}

/* ── Mobile StockBadge ── */
function StockBadgeMobile({ product }) {
  const [mode,   setMode]   = useState(false);
  const [addQty, setAddQty] = useState(1);
  const [saving, setSaving] = useState(false);

  const stockColor =
    product.stock === 0   ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
    : product.stock <= 5  ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400'
    : product.stock <= 10 ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400'
                          : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';

  const handleSave = async () => {
    setSaving(true);
    try {
      await productService.refillStock(product.id, addQty);
      setMode(false);
      setAddQty(1);
    } catch {} finally { setSaving(false); }
  };

  if (mode) {
    return (
      <div className="flex items-center gap-1 mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
        <span className="text-xs text-gray-500 mr-1">Agregar:</span>
        <button onClick={() => setAddQty(q => Math.max(1, q-1))} className="w-6 h-6 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-600 flex items-center justify-center text-xs"><Minus size={10}/></button>
        <input type="number" min={1} value={addQty} onChange={e => setAddQty(Math.max(1, parseInt(e.target.value)||1))}
          className="w-12 text-center text-xs font-bold border border-cream-300 dark:border-cream-700 rounded-md py-0.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none"/>
        <button onClick={() => setAddQty(q => q+1)} className="w-6 h-6 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-600 flex items-center justify-center"><Plus size={10}/></button>
        <button onClick={handleSave} disabled={saving} className="w-6 h-6 rounded-md bg-green-500 text-white flex items-center justify-center disabled:opacity-50">
          {saving ? <span className="w-3 h-3 border border-white/50 border-t-white rounded-full animate-spin"/> : <Check size={11}/>}
        </button>
        <button onClick={() => { setMode(false); setAddQty(1); }} className="w-6 h-6 rounded-md bg-gray-100 dark:bg-gray-700 text-gray-500 flex items-center justify-center"><X size={10}/></button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 mt-2">
      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${stockColor}`}>
        {product.stock === 0 ? 'Agotado' : `Stock: ${product.stock}`}
      </span>
      <button onClick={() => setMode(true)} className="flex items-center gap-1 text-xs text-cream-600 dark:text-cream-400 font-semibold hover:underline">
        <PackagePlus size={12}/> Rellenar
      </button>
    </div>
  );
}

/* ── componente principal ── */
export default function ProductList({ products, onEdit, onDelete, isLoading, isAdmin }) {
  const [search,    setSearch]    = useState('');
  const [catFilter, setCatFilter] = useState('Todas');

  const filtered = products.filter(p => {
    const matchSearch = p.nombre.toLowerCase().includes(search.toLowerCase());
    const matchCat    = catFilter === 'Todas' || p.categoria === catFilter;
    return matchSearch && matchCat;
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-cream-600" />
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
        <span className="text-6xl">🧀</span>
        <p className="text-gray-500 dark:text-gray-400 mt-3 font-medium">No hay productos todavía.</p>
        {isAdmin && <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Haz clic en "Nuevo Producto" para comenzar.</p>}
      </div>
    );
  }

  return (
    <div>
      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar producto..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-9 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-cream-500 focus:ring-2 focus:ring-cream-100 dark:focus:ring-cream-900 text-sm transition"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {CATEGORIAS.map(cat => (
            <button key={cat} onClick={() => setCatFilter(cat)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
                catFilter === cat
                  ? 'bg-cream-600 text-white'
                  : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-cream-400'
              }`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-10 text-gray-400 dark:text-gray-500 text-sm">
          No se encontraron productos con esa búsqueda.
        </div>
      )}

      {/* Vista Desktop */}
      {filtered.length > 0 && (
        <div className="hidden md:block bg-white dark:bg-gray-900 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-800">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
              <tr>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Producto</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Categoría</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Precio</th>
                <th className="px-5 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Stock
                  {isAdmin && <span className="ml-1 text-[10px] text-gray-400 normal-case font-normal">(hover para rellenar)</span>}
                </th>
                {isAdmin && <th className="px-5 py-3 text-center text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Acciones</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
              {filtered.map(product => (
                <tr key={product.id} className="hover:bg-cream-50 dark:hover:bg-gray-800 transition group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <img src={product.rutaImagen} alt={product.nombre} loading="lazy" decoding="async" width={40} height={40}
                        className="w-10 h-10 object-cover rounded-lg flex-shrink-0"
                        onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/40/EDD9B0/B8781E?text=Q'; }}
                      />
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-gray-100 text-sm">{product.nombre}</p>
                        {product.descripcion && <p className="text-xs text-gray-400 dark:text-gray-500 line-clamp-1">{product.descripcion}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs font-medium bg-cream-100 dark:bg-cream-900/30 text-cream-700 dark:text-cream-400 px-2.5 py-1 rounded-full">
                      {product.categoria}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 font-bold text-gray-800 dark:text-gray-100">
                    ${product.precio.toFixed(2)}
                  </td>
                  <td className="px-5 py-3.5">
                    {isAdmin ? <StockCell product={product} /> : (
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        product.stock === 0 ? 'bg-red-100 text-red-700' : product.stock <= 5 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                      }`}>{product.stock === 0 ? 'Agotado' : product.stock}</span>
                    )}
                  </td>
                  {isAdmin && (
                    <td className="px-5 py-3.5 text-center">
                      <div className="flex gap-2 justify-center opacity-0 group-hover:opacity-100 transition">
                        <button onClick={() => onEdit(product)}
                          className="bg-blue-100 dark:bg-blue-900/40 hover:bg-blue-200 text-blue-700 dark:text-blue-400 p-1.5 rounded-lg transition" title="Editar">
                          <Edit2 size={15} />
                        </button>
                        <button onClick={() => onDelete(product.id, product.nombre)}
                          className="bg-red-100 dark:bg-red-900/40 hover:bg-red-200 text-red-700 dark:text-red-400 p-1.5 rounded-lg transition" title="Eliminar">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-5 py-2.5 border-t border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-800 text-xs text-gray-400 dark:text-gray-500">
            {filtered.length} de {products.length} productos
          </div>
        </div>
      )}

      {/* Vista Móvil */}
      {filtered.length > 0 && (
        <div className="md:hidden space-y-3">
          {filtered.map(product => (
            <div key={product.id} className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-4 border-l-4 border-cream-500">
              <div className="flex gap-3">
                <img src={product.rutaImagen} alt={product.nombre} loading="lazy" decoding="async" width={64} height={64}
                  className="w-16 h-16 object-cover rounded-xl flex-shrink-0"
                  onError={e => { e.target.onerror = null; e.target.src = 'https://placehold.co/64/EDD9B0/B8781E?text=Q'; }}
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-800 dark:text-gray-100 text-sm truncate">{product.nombre}</h4>
                  <span className="text-xs font-medium bg-cream-100 dark:bg-cream-900/30 text-cream-700 dark:text-cream-400 px-2 py-0.5 rounded-full">
                    {product.categoria}
                  </span>
                  <p className="font-bold text-cream-600 dark:text-cream-400 mt-1">${product.precio.toFixed(2)}</p>
                  {isAdmin
                    ? <StockBadgeMobile product={product} />
                    : <span className={`mt-1 inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${
                        product.stock === 0 ? 'bg-red-100 text-red-700' : product.stock <= 5 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                      }`}>{product.stock === 0 ? 'Agotado' : `Stock: ${product.stock}`}</span>
                  }
                </div>
              </div>

              {isAdmin && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <button onClick={() => onEdit(product)}
                    className="flex-1 bg-blue-100 dark:bg-blue-900/40 hover:bg-blue-200 text-blue-700 dark:text-blue-400 py-2 rounded-xl text-sm font-medium transition flex items-center justify-center gap-1.5">
                    <Edit2 size={14}/> Editar
                  </button>
                  <button onClick={() => onDelete(product.id, product.nombre)}
                    className="flex-1 bg-red-100 dark:bg-red-900/40 hover:bg-red-200 text-red-700 dark:text-red-400 py-2 rounded-xl text-sm font-medium transition flex items-center justify-center gap-1.5">
                    <Trash2 size={14}/> Eliminar
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
