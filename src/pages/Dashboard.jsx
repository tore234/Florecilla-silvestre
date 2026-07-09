import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useProducts } from '../hooks/useProducts';
import { useOrders } from '../hooks/useOrders';
import ProductForm from '../components/Dashboard/ProductForm';
import ProductList from '../components/Dashboard/ProductList';
import DashboardStats from '../components/Dashboard/DashboardStats';
import UserManagement from '../components/Dashboard/UserManagement';
import OrdersList from '../components/Dashboard/OrdersList';
import { LogOut, Plus, Sun, Moon, ShieldCheck, Eye, ChevronLeft, Package, Users, ShoppingBag } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { alert } from '../services/alert';

export default function Dashboard() {
  const { user, isAdmin, logout, loading: authLoading } = useAuth();
  const { products, loading: productsLoading, error, addProduct, updateProduct, deleteProduct } = useProducts();
  const { orders, cortes, loading: ordersLoading } = useOrders();

  const todayOrders = orders.filter(o => {
    const d = new Date(o.timestamp);
    const now = new Date();
    return d.getDate() === now.getDate() && d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const { isDark, toggle } = useTheme();
  const [activeTab, setActiveTab] = useState('productos');
  const [showForm, setShowForm]           = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) navigate('/admin');
  }, [user, authLoading, navigate]);

  const handleAddProduct = async (formData) => {
    try {
      await addProduct(formData);
      setShowForm(false);
      setEditingProduct(null);
      alert.success('¡Producto agregado!', `"${formData.nombre}" fue registrado correctamente.`);
    } catch (err) {
      alert.error('Error al agregar', err.message);
    }
  };

  const handleUpdateProduct = async (formData) => {
    try {
      await updateProduct(editingProduct.id, formData);
      setShowForm(false);
      setEditingProduct(null);
      alert.success('¡Producto actualizado!', `"${formData.nombre}" fue guardado correctamente.`);
    } catch (err) {
      alert.error('Error al actualizar', err.message);
    }
  };

  const handleDeleteProduct = async (id, nombre) => {
    const confirmed = await alert.confirmDelete(nombre);
    if (!confirmed) return;
    try {
      await deleteProduct(id);
      alert.success('Producto eliminado', `"${nombre}" fue eliminado del inventario.`);
    } catch (err) {
      alert.error('Error al eliminar', err.message);
    }
  };

  const handleLogout = async () => {
    const confirmed = await alert.confirm({
      title: '¿Cerrar sesión?',
      html: '<p style="color:#6b7280;font-size:0.875rem">Se cerrará tu sesión de administrador.</p>',
      confirmText: 'Sí, salir',
      cancelText: 'Cancelar',
    });
    if (!confirmed) return;
    try {
      await logout();
      navigate('/');
    } catch {
      alert.error('Error', 'No se pudo cerrar la sesión.');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cream-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">

      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-3 flex justify-between items-center mb-3">
            <div className="flex items-center gap-3">
              {showForm && (
                <button
                  onClick={() => { setShowForm(false); setEditingProduct(null); }}
                  className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  <ChevronLeft size={20} />
                </button>
              )}
              <div>
                <h1 className="text-xl font-bold text-cream-600 dark:text-cream-400 leading-none">
                  🌸 Florecilla Silvestre
                </h1>
                <div className="flex items-center gap-2 mt-0.5">
                  {isAdmin ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage-700 dark:text-sage-400 bg-sage-100 dark:bg-sage-900/40 px-2 py-0.5 rounded-full">
                      <ShieldCheck size={10} /> Administrador
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/40 px-2 py-0.5 rounded-full">
                      <Eye size={10} /> Solo lectura
                    </span>
                  )}
                  <span className="text-xs text-gray-400 dark:text-gray-500 hidden sm:inline">
                    {user?.email}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={toggle}
                className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                title={isDark ? 'Modo claro' : 'Modo oscuro'}
              >
                {isDark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-3 rounded-lg transition"
              >
                <LogOut size={16} />
                <span className="hidden sm:inline">Cerrar Sesión</span>
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          {isAdmin && (
            <div className="flex gap-2 border-t border-gray-200 dark:border-gray-800 pt-3">
              <button
                onClick={() => setActiveTab('productos')}
                className={`flex items-center gap-2 px-4 py-2 font-semibold rounded-t-lg transition-colors ${
                  activeTab === 'productos'
                    ? 'bg-cream-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <Package size={16} />
                Productos
              </button>
              <button
                onClick={() => setActiveTab('pedidos')}
                className={`flex items-center gap-2 px-4 py-2 font-semibold rounded-t-lg transition-colors ${
                  activeTab === 'pedidos'
                    ? 'bg-cream-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <ShoppingBag size={16} />
                Pedidos
                {todayOrders.length > 0 && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center ${
                    activeTab === 'pedidos'
                      ? 'bg-white/30 text-white'
                      : 'bg-green-500 text-white animate-pulse'
                  }`}>
                    {todayOrders.length}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab('usuarios')}
                className={`flex items-center gap-2 px-4 py-2 font-semibold rounded-t-lg transition-colors ${
                  activeTab === 'usuarios'
                    ? 'bg-cream-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                <Users size={16} />
                Usuarios
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Banner solo lectura */}
      {!isAdmin && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border-b border-blue-200 dark:border-blue-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 text-blue-700 dark:text-blue-400 text-sm">
            <Eye size={15} />
            <span>Modo <strong>solo lectura</strong> — Contacta al administrador para realizar cambios.</span>
          </div>
        </div>
      )}

      {/* Error de carga */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div className="bg-amber-100 dark:bg-amber-900/30 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-400 px-4 py-3 rounded-xl text-sm">
            ⚠️ {error}
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* TAB: PRODUCTOS */}
        {activeTab === 'productos' && (
          <>
            {showForm ? (
              <ProductForm
                product={editingProduct}
                onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
                onCancel={() => { setShowForm(false); setEditingProduct(null); }}
              />
            ) : (
              <>
                {!productsLoading && <DashboardStats products={products} orders={orders} />}

                {isAdmin && (
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">
                      Inventario de Productos
                    </h2>
                    <button
                      onClick={() => { setEditingProduct(null); setShowForm(true); }}
                      className="flex items-center gap-2 bg-cream-600 hover:bg-cream-700 active:scale-95 text-white font-semibold py-2 px-5 rounded-xl transition shadow-md shadow-cream-200 dark:shadow-cream-900"
                    >
                      <Plus size={18} />
                      Nuevo Producto
                    </button>
                  </div>
                )}

                {!isAdmin && (
                  <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-5">
                    Inventario de Productos
                  </h2>
                )}

                <ProductList
                  products={products}
                  onEdit={isAdmin ? (p) => { setEditingProduct(p); setShowForm(true); } : null}
                  onDelete={isAdmin ? handleDeleteProduct : null}
                  isLoading={productsLoading}
                  isAdmin={isAdmin}
                />
              </>
            )}
          </>
        )}

        {/* TAB: PEDIDOS */}
        {activeTab === 'pedidos' && isAdmin && (
          <OrdersList orders={orders} cortes={cortes} loading={ordersLoading} />
        )}

        {/* TAB: USUARIOS (solo visible para admins) */}
        {activeTab === 'usuarios' && isAdmin && (
          <UserManagement />
        )}
      </main>
    </div>
  );
}
