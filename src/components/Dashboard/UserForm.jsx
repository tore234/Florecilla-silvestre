import { useState } from 'react';
import { Mail, Lock, Phone, User } from 'lucide-react';
import LocationPicker from './LocationPicker';

export default function UserForm({ onSubmit, editingUser = null, isLoading = false }) {
  const [formData, setFormData] = useState({
    email: editingUser?.email || '',
    nombre: editingUser?.nombre || '',
    rol: editingUser?.rol || 'vendedor',
    telefono: editingUser?.telefono || '',
    direccion: editingUser?.direccion || '',
    lat: editingUser?.lat || null,
    lng: editingUser?.lng || null,
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [googleUser, setGoogleUser] = useState(false);

  const roles = ['admin', 'gerente', 'vendedor', 'cliente'];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (!formData.nombre) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!editingUser && !googleUser) {
      if (!formData.password) {
        newErrors.password = 'La contraseña es requerida';
      } else if (formData.password.length < 6) {
        newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
      }
      if (formData.password && formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Las contraseñas no coinciden';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const submitData = {
      email: formData.email,
      nombre: formData.nombre,
      rol: formData.rol,
      telefono: formData.telefono,
      direccion: formData.direccion,
      lat: formData.lat,
      lng: formData.lng,
    };

    if (!editingUser && !googleUser) {
      submitData.password = formData.password;
    }
    if (!editingUser) {
      submitData.googleUser = googleUser;
    }

    onSubmit(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {editingUser ? 'Editar Usuario' : 'Crear Nuevo Usuario'}
      </h3>

      {/* Nombre */}
      <div className="mb-4">
        <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <User size={16} className="mr-2" /> Nombre
        </label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Ej: Juan Pérez"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-white dark:bg-gray-700 focus:ring-2 focus:ring-cream-500 focus:border-transparent"
        />
        {errors.nombre && <p className="text-red-500 text-sm mt-1">{errors.nombre}</p>}
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <Mail size={16} className="mr-2" /> Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="correo@ejemplo.com"
          disabled={editingUser}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-white dark:bg-gray-700 focus:ring-2 focus:ring-cream-500 focus:border-transparent disabled:bg-gray-100 dark:disabled:bg-gray-600"
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      {/* Tipo de cuenta (solo crear) */}
      {!editingUser && (
        <>
          <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={googleUser}
                onChange={(e) => {
                  setGoogleUser(e.target.checked);
                  setErrors({});
                }}
                className="w-4 h-4 accent-cream-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Ya tiene cuenta de Google (sin contraseña)
              </span>
            </label>
            {googleUser && (
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 ml-6">
                Se registrará el perfil. El UID se vinculará automáticamente cuando el usuario inicie sesión con Google.
              </p>
            )}
          </div>

          {!googleUser && (
            <>
              <div className="mb-4">
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Lock size={16} className="mr-2" /> Contraseña
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mínimo 6 caracteres"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-white dark:bg-gray-700 focus:ring-2 focus:ring-cream-500 focus:border-transparent"
                />
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>

              <div className="mb-4">
                <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Lock size={16} className="mr-2" /> Confirmar Contraseña
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repite la contraseña"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-white dark:bg-gray-700 focus:ring-2 focus:ring-cream-500 focus:border-transparent"
                />
                {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
              </div>

              <label className="flex items-center text-sm text-gray-600 dark:text-gray-400 mb-4">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="mr-2"
                />
                Ver contraseñas
              </label>
            </>
          )}
        </>
      )}

      {/* Rol */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Rol
        </label>
        <select
          name="rol"
          value={formData.rol}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-white dark:bg-gray-700 focus:ring-2 focus:ring-cream-500 focus:border-transparent"
        >
          {roles.map(role => (
            <option key={role} value={role}>
              {role.charAt(0).toUpperCase() + role.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Teléfono */}
      <div className="mb-4">
        <label className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          <Phone size={16} className="mr-2" /> Teléfono
        </label>
        <input
          type="tel"
          name="telefono"
          value={formData.telefono}
          onChange={handleChange}
          placeholder="+34 666 123 456"
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-gray-900 dark:text-white dark:bg-gray-700 focus:ring-2 focus:ring-cream-500 focus:border-transparent"
        />
      </div>

      {/* Dirección + Mapa */}
      <LocationPicker
        direccion={formData.direccion}
        lat={formData.lat}
        lng={formData.lng}
        onChange={({ direccion, lat, lng }) =>
          setFormData(prev => ({ ...prev, direccion, lat, lng }))
        }
      />

      {/* Botón submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-cream-500 hover:bg-cream-600 disabled:bg-gray-400 text-white font-semibold py-2 px-4 rounded-md transition-colors"
      >
        {isLoading ? 'Guardando...' : editingUser ? 'Actualizar Usuario' : 'Crear Usuario'}
      </button>
    </form>
  );
}
