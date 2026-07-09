import { useState } from 'react';
import { useUsers } from '../../hooks/useUsers';
import UserForm from './UserForm';
import UserList from './UserList';
import { alert } from '../../services/alert';
import { Plus, Users, ChevronLeft } from 'lucide-react';

export default function UserManagement() {
  const { users, loading, error, addUser, updateUser, assignRole, changeUserStatus, deleteUser } = useUsers();
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddUser = async (formData) => {
    try {
      setIsSubmitting(true);
      await addUser(formData);
      setShowForm(false);
      alert.success('¡Usuario creado!', `${formData.nombre} fue registrado correctamente.`);
    } catch (err) {
      alert.error('Error al crear usuario', err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateUser = async (formData) => {
    try {
      setIsSubmitting(true);
      await updateUser(editingUser.id, formData);
      setShowForm(false);
      setEditingUser(null);
      alert.success('¡Usuario actualizado!', `${formData.nombre} fue actualizado correctamente.`);
    } catch (err) {
      alert.error('Error al actualizar', err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDeleteUser = async (userId, nombre) => {
    const confirmed = await alert.confirmDelete(nombre);
    if (!confirmed) return;
    try {
      await deleteUser(userId);
      alert.success('Usuario eliminado', `${nombre} fue eliminado del sistema.`);
    } catch (err) {
      alert.error('Error al eliminar', err.message);
    }
  };

  const handleChangeRole = async (userId, newRole) => {
    try {
      await assignRole(userId, newRole);
      alert.success('¡Rol actualizado!', `El rol fue cambiado a ${newRole}.`);
    } catch (err) {
      alert.error('Error al cambiar rol', err.message);
    }
  };

  const handleChangeStatus = async (userId, newStatus) => {
    try {
      await changeUserStatus(userId, newStatus);
      alert.success('¡Estado actualizado!', `Estado cambiado a ${newStatus}.`);
    } catch (err) {
      alert.error('Error al cambiar estado', err.message);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cream-600" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <Users size={24} className="text-cream-600" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Gestión de Usuarios
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400">
          Administra usuarios, roles y permisos del sistema
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg p-4 mb-4">
          <p className="text-red-800 dark:text-red-200">{error}</p>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 rounded-lg p-4 border border-blue-200 dark:border-blue-700">
          <p className="text-sm text-blue-600 dark:text-blue-300 font-medium">Total de Usuarios</p>
          <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">{users.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 rounded-lg p-4 border border-green-200 dark:border-green-700">
          <p className="text-sm text-green-600 dark:text-green-300 font-medium">Administradores</p>
          <p className="text-3xl font-bold text-green-900 dark:text-green-100">
            {users.filter(u => u.rol === 'admin').length}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
          <p className="text-sm text-purple-600 dark:text-purple-300 font-medium">Activos</p>
          <p className="text-3xl font-bold text-purple-900 dark:text-purple-100">
            {users.filter(u => u.estado === 'activo').length}
          </p>
        </div>
      </div>

      {/* Contenedor principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulario (columna izquierda en desktop) */}
        {showForm && (
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <UserForm
                onSubmit={editingUser ? handleUpdateUser : handleAddUser}
                editingUser={editingUser}
                isLoading={isSubmitting}
              />
              <button
                onClick={handleCancel}
                className="w-full mt-3 py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2"
              >
                <ChevronLeft size={16} /> Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Lista de usuarios (columna derecha en desktop) */}
        <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
          {/* Botón para agregar usuario */}
          {!showForm && (
            <button
              onClick={() => {
                setEditingUser(null);
                setShowForm(true);
              }}
              className="mb-4 bg-cream-500 hover:bg-cream-600 text-white font-semibold py-2 px-4 rounded-md transition-colors flex items-center gap-2"
            >
              <Plus size={18} /> Agregar Usuario
            </button>
          )}

          {/* Lista de usuarios */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-4">
            <UserList
              users={users}
              onEdit={handleEditUser}
              onDelete={handleDeleteUser}
              onChangeRole={handleChangeRole}
              onChangeStatus={handleChangeStatus}
              isLoading={isSubmitting}
            />
          </div>
        </div>
      </div>

      {/* Guía de roles */}
      <div className="mt-8 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">📋 Guía de Roles</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
          <li><strong>Admin:</strong> Acceso total al sistema</li>
          <li><strong>Gerente:</strong> Gestión de usuarios y productos</li>
          <li><strong>Vendedor:</strong> Gestión de productos y órdenes</li>
          <li><strong>Cliente:</strong> Solo ver productos y hacer órdenes</li>
        </ul>
      </div>
    </div>
  );
}
