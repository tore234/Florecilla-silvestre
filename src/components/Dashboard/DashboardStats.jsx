import { useState } from 'react';
import { Package, Archive, Tag, AlertTriangle, TrendingUp, ShoppingBag, ChevronRight } from 'lucide-react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line,
} from 'recharts';

const CATEGORY_COLORS = {
  Quesos:   '#B8781E',
  Cremas:   '#84A87E',
  Requesón: '#E8A8B8',
  Calostros:'#6B8CBA',
};
const FALLBACK_COLORS = ['#B8781E','#84A87E','#E8A8B8','#6B8CBA','#D4A850','#5A7548'];

function CustomPieTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-bold text-gray-800 dark:text-white">{name}</p>
      <p className="text-gray-500 dark:text-gray-400">{value} productos</p>
    </div>
  );
}

function CustomBarTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-bold text-gray-800 dark:text-white mb-1">{label}</p>
      <p className="text-cream-600 dark:text-cream-400 font-semibold">{payload[0].value} unidades</p>
    </div>
  );
}

function CustomLineTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg text-xs">
      <p className="font-bold text-gray-800 dark:text-white mb-1">{label}</p>
      <p className="text-sage-600 dark:text-sage-400 font-semibold">{payload[0].value} pedidos</p>
    </div>
  );
}

/* Hace scroll suave a la sección y aplica un flash de highlight */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  el.classList.add('ring-2', 'ring-offset-2', 'ring-cream-400', 'dark:ring-cream-600');
  setTimeout(() => {
    el.classList.remove('ring-2', 'ring-offset-2', 'ring-cream-400', 'dark:ring-cream-600');
  }, 1800);
}

export default function DashboardStats({ products, orders = [] }) {
  const [hoveredCard, setHoveredCard] = useState(null);

  const totalProductos = products.length;
  const totalStock     = products.reduce((s, p) => s + (p.stock || 0), 0);
  const categorias     = [...new Set(products.map(p => p.categoria))].length;
  const stockBajo      = products.filter(p => p.stock > 0 && p.stock <= 5).length;
  const agotados       = products.filter(p => p.stock === 0).length;
  const alertas        = stockBajo + agotados;

  const catMap = products.reduce((acc, p) => {
    acc[p.categoria] = (acc[p.categoria] || 0) + 1;
    return acc;
  }, {});
  const pieData = Object.entries(catMap).map(([name, value]) => ({ name, value }));

  const barData = [...products]
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 8)
    .map(p => ({ nombre: p.nombre.length > 14 ? p.nombre.slice(0, 13) + '…' : p.nombre, stock: p.stock }));

  const stockBueno = products.filter(p => p.stock > 5).length;
  const pctOk = totalProductos ? Math.round((stockBueno / totalProductos) * 100) : 0;

  const totalPedidos = orders.length;
  const totalVendido = orders.reduce((s, o) => s + (o.total || 0), 0);

  const today = new Date();
  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().slice(0, 10);
  });
  const ordersByDay = last7.map(date => ({
    fecha: date.slice(5),
    pedidos: orders.filter(o => o.timestamp?.slice(0, 10) === date).length,
  }));

  const prodMap = orders.reduce((acc, o) => {
    const key = o.productName || 'Desconocido';
    acc[key] = (acc[key] || 0) + (o.qty || 1);
    return acc;
  }, {});
  const topProductos = Object.entries(prodMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([nombre, cantidad]) => ({
      nombre: nombre.length > 14 ? nombre.slice(0, 13) + '…' : nombre,
      cantidad,
    }));

  const cards = [
    {
      id: 'card-productos',
      label: 'Total Productos', value: totalProductos,
      icon: Package, bg: 'bg-cream-50 dark:bg-cream-900/20',
      iconColor: 'text-cream-600 dark:text-cream-400',
      border: 'border-cream-200 dark:border-cream-800',
      hoverBorder: 'hover:border-cream-400 dark:hover:border-cream-600',
      target: 'chart-categorias',
      hint: 'Ver por categoría',
    },
    {
      id: 'card-stock',
      label: 'Unidades en Stock', value: totalStock,
      icon: Archive, bg: 'bg-sage-50 dark:bg-sage-900/20',
      iconColor: 'text-sage-600 dark:text-sage-400',
      border: 'border-sage-200 dark:border-sage-800',
      hoverBorder: 'hover:border-sage-400 dark:hover:border-sage-600',
      target: 'chart-stock',
      hint: 'Ver stock por producto',
    },
    {
      id: 'card-cats',
      label: 'Categorías', value: categorias,
      icon: Tag, bg: 'bg-blue-50 dark:bg-blue-900/20',
      iconColor: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-200 dark:border-blue-800',
      hoverBorder: 'hover:border-blue-400 dark:hover:border-blue-600',
      target: 'chart-categorias',
      hint: 'Ver distribución',
    },
    {
      id: 'card-alertas',
      label: alertas > 0 ? `${agotados} agotados / ${stockBajo} bajo stock` : 'Inventario saludable',
      value: alertas,
      icon: alertas > 0 ? AlertTriangle : TrendingUp,
      bg: alertas > 0 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-green-50 dark:bg-green-900/20',
      iconColor: alertas > 0 ? 'text-red-500 dark:text-red-400' : 'text-green-600 dark:text-green-400',
      border: alertas > 0 ? 'border-red-200 dark:border-red-800' : 'border-green-200 dark:border-green-800',
      hoverBorder: alertas > 0 ? 'hover:border-red-400 dark:hover:border-red-600' : 'hover:border-green-400',
      target: alertas > 0 ? 'section-alertas' : 'section-salud',
      hint: alertas > 0 ? 'Ver productos críticos' : 'Ver salud del inventario',
    },
    {
      id: 'card-pedidos',
      label: 'Pedidos vía WhatsApp', value: totalPedidos,
      icon: ShoppingBag, bg: 'bg-purple-50 dark:bg-purple-900/20',
      iconColor: 'text-purple-600 dark:text-purple-400',
      border: 'border-purple-200 dark:border-purple-800',
      hoverBorder: 'hover:border-purple-400 dark:hover:border-purple-600',
      target: 'chart-pedidos-line',
      hint: 'Ver tendencia de pedidos',
    },
    {
      id: 'card-vendido',
      label: 'Total vendido (MXN)',
      value: `$${totalVendido.toLocaleString('es-MX', { minimumFractionDigits: 2 })}`,
      icon: TrendingUp, bg: 'bg-emerald-50 dark:bg-emerald-900/20',
      iconColor: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-200 dark:border-emerald-800',
      hoverBorder: 'hover:border-emerald-400 dark:hover:border-emerald-600',
      target: 'chart-pedidos-top',
      hint: 'Ver top productos',
    },
  ];

  return (
    <div className="mb-8 space-y-6">

      {/* ── Tarjetas de resumen (clicables) ── */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          const isHovered = hoveredCard === card.id;
          return (
            <button
              key={card.id}
              onClick={() => scrollToSection(card.target)}
              onMouseEnter={() => setHoveredCard(card.id)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`
                ${card.bg} ${card.border} ${card.hoverBorder}
                border rounded-2xl p-4 flex items-center gap-3
                transition-all duration-200 cursor-pointer text-left w-full
                hover:shadow-md hover:-translate-y-0.5 active:scale-95 active:translate-y-0
              `}
            >
              <div className={`${card.iconColor} p-2.5 rounded-xl bg-white/60 dark:bg-black/20 flex-shrink-0 transition-transform duration-200 ${isHovered ? 'scale-110' : ''}`}>
                <Icon size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xl font-extrabold text-gray-900 dark:text-white leading-none">{card.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 leading-tight truncate">{card.label}</p>
                <p className={`text-[10px] font-semibold mt-1 flex items-center gap-0.5 transition-opacity duration-200 ${isHovered ? 'opacity-100' : 'opacity-0'} ${card.iconColor}`}>
                  {card.hint} <ChevronRight size={10} />
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* ── Gráficas de inventario ── */}
      {products.length > 0 && (
        <div id="chart-categorias" className="grid grid-cols-1 lg:grid-cols-3 gap-4 rounded-2xl transition-all duration-300">

          {/* Donut — distribución por categoría */}
          <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
              Productos por categoría
            </h3>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%" cy="50%"
                    innerRadius={52} outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell
                        key={entry.name}
                        fill={CATEGORY_COLORS[entry.name] || FALLBACK_COLORS[i % FALLBACK_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    formatter={(v) => <span className="text-xs text-gray-600 dark:text-gray-400">{v}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-gray-400 text-center py-10">Sin datos</p>
            )}
          </div>

          {/* Barra — stock por producto */}
          <div id="chart-stock" className="lg:col-span-2 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm transition-all duration-300">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
              Stock por producto
            </h3>
            {barData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={barData} margin={{ top: 0, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-gray-700" />
                  <XAxis dataKey="nombre" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomBarTooltip />} cursor={{ fill: 'rgba(184,120,30,0.06)' }} />
                  <Bar dataKey="stock" radius={[6, 6, 0, 0]}>
                    {barData.map((entry, i) => (
                      <Cell
                        key={i}
                        fill={entry.stock === 0 ? '#FCA5A5' : entry.stock <= 5 ? '#FCD34D' : '#B8781E'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-gray-400 text-center py-10">Sin datos</p>
            )}
          </div>
        </div>
      )}

      {/* ── Salud del inventario ── */}
      {products.length > 0 && (
        <div id="section-salud" className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm transition-all duration-300">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300">Salud del inventario</h3>
            <span className="text-sm font-bold text-cream-600 dark:text-cream-400">{pctOk}% en buen estado</span>
          </div>
          <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
            <div className="bg-cream-500 transition-all duration-700 rounded-l-full" style={{ width: `${pctOk}%` }} />
            <div className="bg-amber-400 transition-all duration-700" style={{ width: `${totalProductos ? Math.round((stockBajo / totalProductos) * 100) : 0}%` }} />
            <div className="bg-red-400 transition-all duration-700 rounded-r-full flex-1" />
          </div>
          <div className="flex gap-6 mt-2.5">
            {[
              { color: 'bg-cream-500', label: `Stock normal (${stockBueno})` },
              { color: 'bg-amber-400', label: `Stock bajo (${stockBajo})` },
              { color: 'bg-red-400',   label: `Agotados (${agotados})` },
            ].map(({ color, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
                <span className="text-xs text-gray-500 dark:text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Alertas de stock crítico ── */}
      {alertas > 0 && (
        <div id="section-alertas" className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4 transition-all duration-300">
          <h3 className="text-sm font-bold text-red-700 dark:text-red-400 mb-3 flex items-center gap-2">
            <AlertTriangle size={15} /> Productos que necesitan atención
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {products.filter(p => p.stock <= 5).map(p => (
              <div key={p.id} className="flex items-center justify-between bg-white dark:bg-gray-900 rounded-xl px-3 py-2 border border-red-100 dark:border-red-800">
                <span className="text-sm text-gray-800 dark:text-gray-200 font-medium truncate">{p.nombre}</span>
                <span className={`ml-2 text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                  p.stock === 0
                    ? 'bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400'
                    : 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-400'
                }`}>
                  {p.stock === 0 ? 'Agotado' : `${p.stock} u.`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Gráficas de pedidos ── */}
      {orders.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          <div id="chart-pedidos-line" className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm transition-all duration-300">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
              Pedidos — últimos 7 días
            </h3>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={ordersByDay} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-gray-700" />
                <XAxis dataKey="fecha" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomLineTooltip />} />
                <Line
                  type="monotone" dataKey="pedidos"
                  stroke="#84A87E" strokeWidth={2.5}
                  dot={{ r: 4, fill: '#84A87E', strokeWidth: 0 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div id="chart-pedidos-top" className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl p-5 shadow-sm transition-all duration-300">
            <h3 className="text-sm font-bold text-gray-700 dark:text-gray-300 mb-4">
              Productos más pedidos
            </h3>
            {topProductos.length > 0 ? (
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={topProductos} layout="vertical" margin={{ top: 0, right: 8, left: 4, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} className="dark:stroke-gray-700" />
                  <XAxis type="number" allowDecimals={false} tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="nombre" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} width={80} />
                  <Tooltip
                    content={({ active, payload, label }) =>
                      active && payload?.length ? (
                        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2 shadow-lg text-xs">
                          <p className="font-bold text-gray-800 dark:text-white">{label}</p>
                          <p className="text-purple-600 dark:text-purple-400 font-semibold">{payload[0].value} unidades</p>
                        </div>
                      ) : null
                    }
                  />
                  <Bar dataKey="cantidad" fill="#9B7DC8" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-gray-400 text-center py-10">Sin datos</p>
            )}
          </div>
        </div>
      )}

      {orders.length === 0 && (
        <div className="bg-purple-50 dark:bg-purple-900/10 border border-purple-100 dark:border-purple-800 rounded-2xl p-5 text-center">
          <ShoppingBag size={28} className="text-purple-300 dark:text-purple-600 mx-auto mb-2" />
          <p className="text-sm font-semibold text-purple-500 dark:text-purple-400">Sin pedidos registrados aún</p>
          <p className="text-xs text-gray-400 mt-1">Los pedidos de WhatsApp aparecerán aquí automáticamente</p>
        </div>
      )}

    </div>
  );
}
