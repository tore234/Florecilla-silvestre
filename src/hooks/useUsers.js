import { useState, useEffect } from 'react';
import { userService } from '../services/userService';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ✅ Cargar todos los usuarios al montar
  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ Obtener todos los usuarios
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userService.getAllUsers();
      setUsers(data);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Agregar usuario
  const addUser = async (userData) => {
    try {
      const newUser = await userService.createUser(userData);
      setUsers([...users, newUser]);
      return newUser;
    } catch (err) {
      console.error('Error adding user:', err);
      throw err;
    }
  };

  // ✅ Actualizar usuario
  const updateUser = async (userId, updateData) => {
    try {
      const updatedUser = await userService.updateUser(userId, updateData);
      setUsers(users.map(u => (u.id === userId ? { ...u, ...updateData } : u)));
      return updatedUser;
    } catch (err) {
      console.error('Error updating user:', err);
      throw err;
    }
  };

  // ✅ Asignar rol
  const assignRole = async (userId, newRole) => {
    try {
      await userService.assignRole(userId, newRole);
      setUsers(users.map(u => (u.id === userId ? { ...u, rol: newRole } : u)));
      return { success: true };
    } catch (err) {
      console.error('Error assigning role:', err);
      throw err;
    }
  };

  // ✅ Cambiar estado de usuario
  const changeUserStatus = async (userId, newStatus) => {
    try {
      await userService.changeUserStatus(userId, newStatus);
      setUsers(users.map(u => (u.id === userId ? { ...u, estado: newStatus } : u)));
      return { success: true };
    } catch (err) {
      console.error('Error changing status:', err);
      throw err;
    }
  };

  // ✅ Eliminar usuario
  const deleteUser = async (userId) => {
    try {
      await userService.deleteUser(userId);
      setUsers(users.filter(u => u.id !== userId));
      return { success: true };
    } catch (err) {
      console.error('Error deleting user:', err);
      throw err;
    }
  };

  // ✅ Obtener usuarios por rol
  const getUsersByRole = async (role) => {
    try {
      const data = await userService.getUsersByRole(role);
      return data;
    } catch (err) {
      console.error('Error fetching users by role:', err);
      throw err;
    }
  };

  return {
    users,
    loading,
    error,
    fetchUsers,
    addUser,
    updateUser,
    assignRole,
    changeUserStatus,
    deleteUser,
    getUsersByRole,
  };
};
