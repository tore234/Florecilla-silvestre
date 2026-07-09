import { Edit2, Trash2, Shield, User, CheckCircle, XCircle } from 'lucide-react';

export default function UserList({
  users,
  onEdit,
  onDelete,
  onChangeRole,
  onChangeStatus,
  isLoading = false,
}) {
  const getRoleColor = (role) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'gerente':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'vendedor':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cliente':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'activo':
        return 'text-green-600 dark:text-green-400';
      case 'inactivo':
        return 'text-gray-600 dark:text-gray-400';
      case 'suspendido':
        return 'text-red-600 dark:text-red-400';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'activo':
        return 'Activo';
      case 'inactivo':
        return 'Inactivo';
      case 'suspendido':
        return 'Suspendido';
      default:
        return status;
    }
  };

  if (users.length === 0) {
    return (
      <div className="text-center py-8">
        <User size={48} className="mx-auto text-gray-300 dark:text-gray-700 mb-2" />
        <p className="text-gray-500 dark:text-gray-400">No hay usuarios registrados</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Desktop - Tabla */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Nombre</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Email</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Rol</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Estado</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr
                key={user.firestoreId || user.id}
                className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <td className="py-3 px-4">
                  <p className="text-gray-900 dark:text-white font-medium">{user.nombre}</p>
                </td>
                <td className="py-3 px-4">
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{user.email}</p>
                </td>
                <td className="py-3 px-4">
                  <select
                    value={user.rol}
                    onChange={(e) => onChangeRole(user.id, e.target.value)}
                    className={`px-2 py-1 rounded text-xs font-semibold ${getRoleColor(user.rol)} border-0 cursor-pointer`}
                    disabled={isLoading}
                  >
                    <option value="admin">Admin</option>
                    <option value="gerente">Gerente</option>
                    <option value="vendedor">Vendedor</option>
                    <option value="cliente">Cliente</option>
                  </select>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <select
                      value={user.estado || 'activo'}
                      onChange={(e) => onChangeStatus(user.id, e.target.value)}
                      className="px-2 py-1 rounded text-xs border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white cursor-pointer"
                      disabled={isLoading}
                    >
                      <option value="activo">Activo</option>
                      <option value="inactivo">Inactivo</option>
                      <option value="suspendido">Suspendido</option>
                    </select>
                    {user.estado === 'activo' ? (
                      <CheckCircle size={16} className={getStatusColor(user.estado)} />
                    ) : (
                      <XCircle size={16} className={getStatusColor(user.estado)} />
                    )}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit(user)}
                      className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900 rounded transition-colors"
                      title="Editar"
                      disabled={isLoading}
                    >
                      <Edit2 size={16} className="text-blue-600 dark:text-blue-400" />
                    </button>
                    <button
                      onClick={() => onDelete(user.id, user.nombre)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900 rounded transition-colors"
                      title="Eliminar"
                      disabled={isLoading}
                    >
                      <Trash2 size={16} className="text-red-600 dark:text-red-400" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile - Cards */}
      <div className="md:hidden space-y-3">
        {users.map(user => (
          <div
            key={user.firestoreId || user.id}
            className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{user.nombre}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">{user.email}</p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => onEdit(user)}
                  className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900 rounded"
                  disabled={isLoading}
                >
                  <Edit2 size={14} className="text-blue-600 dark:text-blue-400" />
                </button>
                <button
                  onClick={() => onDelete(user.id, user.nombre)}
                  className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900 rounded"
                  disabled={isLoading}
                >
                  <Trash2 size={14} className="text-red-600 dark:text-red-400" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-600 dark:text-gray-400">Rol</label>
                <select
                  value={user.rol}
                  onChange={(e) => onChangeRole(user.id, e.target.value)}
                  className={`w-full px-2 py-1 rounded text-xs font-semibold ${getRoleColor(user.rol)} border-0 cursor-pointer`}
                  disabled={isLoading}
                >
                  <option value="admin">Admin</option>
                  <option value="gerente">Gerente</option>
                  <option value="vendedor">Vendedor</option>
                  <option value="cliente">Cliente</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-gray-600 dark:text-gray-400">Estado</label>
                <select
                  value={user.estado || 'activo'}
                  onChange={(e) => onChangeStatus(user.id, e.target.value)}
                  className="w-full px-2 py-1 rounded text-xs border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white cursor-pointer"
                  disabled={isLoading}
                >
                  <option value="activo">Activo</option>
                  <option value="inactivo">Inactivo</option>
                  <option value="suspendido">Suspendido</option>
                </select>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
