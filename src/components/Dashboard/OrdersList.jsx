import { useState, useMemo } from 'react';
import {
  ShoppingBag, MapPin, Search, ExternalLink, TrendingUp,
  Calendar, Clock, X, CheckCircle2, Package, RotateCcw,
  Truck, Trash2, Scissors, ChevronDown, ChevronUp, AlertTriangle,
} from 'lucide-react';
import { orderService } from '../../services/orderService';
import { alert } from '../../services/alert';

/* ─── helpers ─────────────────────────────────────────────── */
function timeAgo(iso) {
  if (!iso) return '—';
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  if (min < 1)  return 'Ahora mismo';
  if (min < 60) return `hace ${min} min`;
  const hr = Math.floor(min / 60);
  if (hr < 24)  return `hace ${hr} h`;
  const d = Math.floor(hr / 24);
  return `hace ${d} día${d > 1 ? 's' : ''}`;
}

function fmt(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleString('es-MX', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

function isNew(iso) { return Date.now() - new Date(iso).getTime() < 10 * 60 * 1000; }

function isToday(iso) {
  const d = new Date(iso), n = new Date();
  return d.getDate() === n.getDate() && d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
}

const CAT = {
  Quesos:   'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
  Cremas:   'bg-sage-100 text-sage-700 dark:bg-sage-900/40 dark:text-sage-400',
  Requesón: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-400',
  Calostros:'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400',
};

/* ─── tarjeta de pedido ─── */
function OrderCard({ order, num, onDeliver, onUndo, busy }) {
  const done   = order.status === 'entregado';
  const newest = !done && isNew(order.timestamp);

  return (
    <div className={`bg-white dark:bg-gray-900 border rounded-2xl overflow-hidden transition-all duration-300 ${
      done    ? 'border-green-200 dark:border-green-800 opacity-90'
      : newest ? 'border-orange-300 dark:border-orange-700 shadow-lg shadow-orange-100 dark:shadow-orange-900/20'
               : 'border-gray-100 dark:border-gray-800 shadow-sm'
    }`}>
      <div className={`h-1 ${done ? 'bg-green-400' : newest ? 'bg-orange-400' : 'bg-gray-200 dark:bg-gray-700'}`} />

      <div className="p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">

          {/* Número / check */}
          <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 font-extrabold text-sm ${
            done ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                 : 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
          }`}>
            {done ? <CheckCircle2 size={20} /> : `#${num}`}
          </div>

          {/* Datos */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-bold text-gray-900 dark:text-white">{order.productName}</span>
              {newest && <span className="text-[10px] font-bold bg-orange-500 text-white px-2 py-0.5 rounded-full animate-pulse">NUEVO</span>}
              {done   && <span className="text-[10px] font-bold bg-green-500 text-white px-2 py-0.5 rounded-full">ENTREGADO</span>}
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${CAT[order.categoria] || 'bg-gray-100 text-gray-600'}`}>{order.categoria}</span>
            </div>

            <div className="flex items-center gap-2 text-sm mb-1">
              <span className="text-gray-500 dark:text-gray-400">{order.qty} × ${(order.precio||0).toLocaleString('es-MX',{minimumFractionDigits:2})}</span>
              <span className="text-gray-300 dark:text-gray-600">=</span>
              <span className="font-extrabold text-cream-600 dark:text-cream-400 text-base">${(order.total||0).toLocaleString('es-MX',{minimumFractionDigits:2})}</span>
            </div>

            <div className="flex flex-wrap gap-x-4 text-xs">
              <span className="flex items-center gap-1 text-gray-400"><Clock size={11}/> Pedido {timeAgo(order.timestamp)} — {fmt(order.timestamp)}</span>
              {done && order.deliveredAt && (
                <span className="flex items-center gap-1 text-green-600 dark:text-green-400 font-medium">
                  <CheckCircle2 size={11}/> Entregado {timeAgo(order.deliveredAt)} — {fmt(order.deliveredAt)}
                </span>
              )}
            </div>
          </div>

          {/* Acción */}
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            {!done ? (
              <button onClick={() => onDeliver(order.id)} disabled={busy === order.id}
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 active:scale-95 disabled:opacity-60 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-green-200 dark:shadow-green-900 whitespace-nowrap">
                {busy === order.id
                  ? <span className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"/>
                  : <Truck size={15}/>}
                {busy === order.id ? 'Guardando...' : 'Marcar entregado'}
              </button>
            ) : (
              <button onClick={() => onUndo(order.id)}
                className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                <RotateCcw size={12}/> Deshacer
              </button>
            )}
          </div>
        </div>

        {/* Ubicación */}
        {order.location && (
          <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
            <div className="flex items-start gap-2 bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 rounded-xl p-3">
              <MapPin size={14} className="text-blue-500 dark:text-blue-400 mt-0.5 flex-shrink-0"/>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide mb-0.5">Entrega</p>
                {order.location.address && <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">{order.location.address}</p>}
              </div>
              {order.location.lat && (
                <a href={`https://maps.google.com/?q=${order.location.lat},${order.location.lng}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-800 bg-blue-100 dark:bg-blue-800/40 px-2.5 py-1.5 rounded-lg transition-colors flex-shrink-0">
                  <ExternalLink size={11}/> Mapa
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── tarjeta de corte ─── */
function CorteCard({ corte, index }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
      <button onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
            <Scissors size={16} className="text-amber-600 dark:text-amber-400"/>
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
              Corte #{corte._num} — {fmt(corte.createdAt)}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {corte.totalOrders} pedido{corte.totalOrders !== 1 ? 's' : ''} ·
              <span className="font-semibold text-cream-600 dark:text-cream-400 ml-1">
                ${(corte.totalRevenue||0).toLocaleString('es-MX',{minimumFractionDigits:2})}
              </span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-400 hidden sm:block">
            {fmt(corte.periodStart).split(',')[0]} – {fmt(corte.periodEnd).split(',')[0]}
          </span>
          {open ? <ChevronUp size={16} className="text-gray-400"/> : <ChevronDown size={16} className="text-gray-400"/>}
        </div>
      </button>

      {open && (
        <div className="border-t border-gray-100 dark:border-gray-800 p-4 space-y-3">
          {/* Resumen */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Pedidos', value: corte.totalOrders, color: 'text-purple-600 dark:text-purple-400' },
              { label: 'Total cobrado', value: `$${(corte.totalRevenue||0).toLocaleString('es-MX',{minimumFractionDigits:2})}`, color: 'text-cream-600 dark:text-cream-400' },
              { label: 'Periodo', value: `${fmt(corte.periodStart).split(',')[0]}`, color: 'text-gray-600 dark:text-gray-300' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center">
                <p className={`font-extrabold text-sm ${color}`}>{value}</p>
                <p className="text-[10px] text-gray-400 mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Lista de pedidos del corte */}
          <div className="space-y-1.5 max-h-64 overflow-y-auto">
            {(corte.orderSnapshots || []).map((o, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 rounded-xl px-3 py-2 text-xs">
                <div className="flex items-center gap-2">
                  <span className={`px-1.5 py-0.5 rounded-md font-semibold ${CAT[o.categoria] || 'bg-gray-200 text-gray-600'}`}>{o.categoria}</span>
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{o.productName}</span>
                  <span className="text-gray-400">{o.qty} pza</span>
                </div>
                <span className="font-bold text-cream-600 dark:text-cream-400">
                  ${(o.total||0).toLocaleString('es-MX',{minimumFractionDigits:2})}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── componente principal ─── */
export default function OrdersList({ orders, cortes = [], loading }) {
  const [search,     setSearch]     = useState('');
  const [filter,     setFilter]     = useState('pendientes');
  const [busy,       setBusy]       = useState(null);
  const [showCortes, setShowCortes] = useState(false);
  const [working,    setWorking]    = useState(false);

  const pending   = useMemo(() => orders.filter(o => !o.status || o.status === 'pendiente'), [orders]);
  const delivered = useMemo(() => orders.filter(o => o.status === 'entregado'), [orders]);
  const todayAll  = useMemo(() => orders.filter(o => isToday(o.timestamp)), [orders]);
  const todayRev  = useMemo(() => todayAll.reduce((s, o) => s + (o.total||0), 0), [todayAll]);
  const totalRev  = useMemo(() => orders.reduce((s, o) => s + (o.total||0), 0), [orders]);

  const base = filter === 'pendientes' ? pending : filter === 'entregados' ? delivered : orders;
  const filtered = useMemo(() => {
    if (!search.trim()) return base;
    const q = search.toLowerCase();
    return base.filter(o => o.productName?.toLowerCase().includes(q) || o.categoria?.toLowerCase().includes(q));
  }, [base, search]);

  const handleDeliver = async (id) => {
    setBusy(id);
    try { await orderService.updateStatus(id, 'entregado'); } catch {}
    finally { setBusy(null); }
  };

  const handleUndo = async (id) => {
    try { await orderService.updateStatus(id, 'pendiente'); } catch {}
  };

  const handleDeleteHistory = async () => {
    if (delivered.length === 0) return;
    const ok = await alert.confirm({
      title: 'Eliminar historial',
      html: `<p style="color:#6b7280;font-size:.875rem">Se eliminarán <strong>${delivered.length} pedidos entregados</strong> permanentemente. Esta acción no se puede deshacer.</p>`,
      confirmText: 'Sí, eliminar',
      cancelText: 'Cancelar',
    });
    if (!ok) return;
    setWorking(true);
    try { await orderService.deleteDelivered(delivered); }
    catch { alert.error('Error', 'No se pudo eliminar el historial.'); }
    finally { setWorking(false); }
  };

  const handleCorte = async () => {
    if (delivered.length === 0) {
      alert.error('Sin datos', 'No hay pedidos entregados para hacer un corte.');
      return;
    }
    const rev = delivered.reduce((s, o) => s + (o.total||0), 0);
    const ok = await alert.confirm({
      title: 'Hacer corte de caja',
      html: `<p style="color:#6b7280;font-size:.875rem">
        Se registrará un corte con <strong>${delivered.length} pedidos entregados</strong>
        por un total de <strong>$${rev.toLocaleString('es-MX',{minimumFractionDigits:2})}</strong>.<br/><br/>
        Los pedidos entregados se moverán al historial de cortes y se limpiarán de la lista activa.
      </p>`,
      confirmText: 'Confirmar corte',
      cancelText: 'Cancelar',
    });
    if (!ok) return;
    setWorking(true);
    try {
      await orderService.createCorte(orders);
      alert.success('Corte realizado', 'El corte de caja se guardó correctamente.');
      setShowCortes(true);
    } catch (e) {
      alert.error('Error', e.message || 'No se pudo hacer el corte.');
    } finally {
      setWorking(false);
    }
  };

  const cortesWithNum = useMemo(() =>
    cortes.map((c, i) => ({ ...c, _num: cortes.length - i })),
  [cortes]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-500"/>
      </div>
    );
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">Pedidos</h2>
          <span className="flex items-center gap-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"/>
            En vivo
          </span>
        </div>

        {/* Acciones globales */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDeleteHistory}
            disabled={working || delivered.length === 0}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-red-200 dark:border-red-800 text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            <Trash2 size={13}/>
            Limpiar entregados {delivered.length > 0 && `(${delivered.length})`}
          </button>
          <button
            onClick={handleCorte}
            disabled={working || delivered.length === 0}
            className="flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-md shadow-amber-200 dark:shadow-amber-900"
          >
            {working
              ? <span className="w-3.5 h-3.5 border-2 border-white/50 border-t-white rounded-full animate-spin"/>
              : <Scissors size={13}/>}
            Hacer corte de caja
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: ShoppingBag,  label: 'Total pedidos',  value: orders.length,    color: 'text-purple-600 dark:text-purple-400',  bg: 'bg-purple-50 dark:bg-purple-900/20',  border: 'border-purple-200 dark:border-purple-800' },
          { icon: Package,      label: 'Pendientes',     value: pending.length,   color: 'text-orange-600 dark:text-orange-400',  bg: 'bg-orange-50 dark:bg-orange-900/20',  border: 'border-orange-200 dark:border-orange-800' },
          { icon: CheckCircle2, label: 'Entregados',     value: delivered.length, color: 'text-green-600 dark:text-green-400',    bg: 'bg-green-50 dark:bg-green-900/20',    border: 'border-green-200 dark:border-green-800' },
          { icon: TrendingUp,   label: 'Ingresos total', value: `$${totalRev.toLocaleString('es-MX',{minimumFractionDigits:2})}`, color: 'text-cream-600 dark:text-cream-400', bg: 'bg-cream-50 dark:bg-cream-900/20', border: 'border-cream-200 dark:border-cream-800' },
        ].map(({ icon: Icon, label, value, color, bg, border }) => (
          <div key={label} className={`${bg} ${border} border rounded-2xl p-4 flex items-center gap-3`}>
            <div className={`${color} p-2 rounded-xl bg-white/60 dark:bg-black/20`}><Icon size={18}/></div>
            <div>
              <p className="text-xl font-extrabold text-gray-900 dark:text-white leading-none">{value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filtros */}
      <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl w-fit">
        {[
          { key: 'pendientes', label: 'Pendientes', count: pending.length,   dot: pending.length > 0 },
          { key: 'entregados', label: 'Entregados', count: delivered.length, dot: false },
          { key: 'todos',      label: 'Todos',      count: orders.length,    dot: false },
        ].map(({ key, label, count, dot }) => (
          <button key={key} onClick={() => setFilter(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              filter === key
                ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}>
            {dot && <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"/>}
            {label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${filter === key ? 'bg-cream-100 dark:bg-cream-900/30 text-cream-700 dark:text-cream-400' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>
              {count}
            </span>
          </button>
        ))}
      </div>

      {/* Buscador */}
      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"/>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por producto o categoría..."
          className="w-full pl-9 pr-9 py-2.5 text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 text-gray-800 dark:text-gray-200 placeholder-gray-400"/>
        {search && (
          <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
            <X size={14}/>
          </button>
        )}
      </div>

      {/* Lista de pedidos */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingBag size={36} className="text-gray-200 dark:text-gray-700 mx-auto mb-3"/>
          <p className="text-gray-400 font-medium">
            {search ? 'Sin resultados' : filter === 'pendientes' ? 'No hay pedidos pendientes' : filter === 'entregados' ? 'No hay pedidos entregados' : 'No hay pedidos'}
          </p>
          {!search && filter === 'pendientes' && (
            <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">Los pedidos de WhatsApp aparecen aquí en tiempo real</p>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              num={orders.length - orders.findIndex(o => o.id === order.id)}
              onDeliver={handleDeliver}
              onUndo={handleUndo}
              busy={busy}
            />
          ))}
        </div>
      )}

      {/* Pie de resumen */}
      {orders.length > 0 && (
        <div className="border-t border-gray-100 dark:border-gray-800 pt-4 flex flex-wrap gap-6 text-sm text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1.5"><Calendar size={13}/> Hoy: <strong className="text-gray-800 dark:text-gray-200">{todayAll.length} pedidos</strong></span>
          <span className="flex items-center gap-1.5"><TrendingUp size={13}/> <strong className="text-cream-600 dark:text-cream-400">${todayRev.toLocaleString('es-MX',{minimumFractionDigits:2})}</strong></span>
          <span className="flex items-center gap-1.5"><CheckCircle2 size={13}/> Entregados: <strong className="text-green-600 dark:text-green-400">{delivered.length} de {orders.length}</strong></span>
        </div>
      )}

      {/* ── Historial de cortes de caja ── */}
      <div className="border-t border-gray-100 dark:border-gray-800 pt-5">
        <button
          onClick={() => setShowCortes(v => !v)}
          className="flex items-center justify-between w-full group mb-4"
        >
          <div className="flex items-center gap-2">
            <Scissors size={16} className="text-amber-500"/>
            <span className="font-bold text-gray-800 dark:text-gray-100">Historial de cortes de caja</span>
            {cortes.length > 0 && (
              <span className="text-xs bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 font-bold px-2 py-0.5 rounded-full">
                {cortes.length}
              </span>
            )}
          </div>
          {showCortes ? <ChevronUp size={16} className="text-gray-400"/> : <ChevronDown size={16} className="text-gray-400"/>}
        </button>

        {showCortes && (
          cortes.length === 0 ? (
            <div className="text-center py-10 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
              <Scissors size={28} className="text-gray-200 dark:text-gray-700 mx-auto mb-2"/>
              <p className="text-gray-400 text-sm font-medium">No hay cortes registrados aún</p>
              <p className="text-xs text-gray-300 dark:text-gray-600 mt-1">
                Usa "Hacer corte de caja" para registrar el primer cierre
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {/* Resumen total de todos los cortes */}
              <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex flex-wrap gap-6">
                <div>
                  <p className="text-xl font-extrabold text-amber-700 dark:text-amber-400">{cortes.reduce((s,c) => s+c.totalOrders,0)}</p>
                  <p className="text-xs text-gray-500">Pedidos históricos</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-cream-600 dark:text-cream-400">
                    ${cortes.reduce((s,c) => s+(c.totalRevenue||0),0).toLocaleString('es-MX',{minimumFractionDigits:2})}
                  </p>
                  <p className="text-xs text-gray-500">Ingresos históricos totales</p>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-gray-700 dark:text-gray-300">{cortes.length}</p>
                  <p className="text-xs text-gray-500">Cortes realizados</p>
                </div>
              </div>

              {cortesWithNum.map(c => <CorteCard key={c.id} corte={c}/>)}
            </div>
          )
        )}
      </div>
    </div>
  );
}
