import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, where, serverTimestamp } from 'firebase/firestore';
import { createUserWithEmailAndPassword, deleteUser, getAuth } from 'firebase/auth';
import { db, auth } from './firebase';
import { ADMIN_EMAIL } from '../config/roles';

const USERS_COLLECTION = 'usuarios';
let _ensuringProfile = false;

export const userService = {
  // ✅ Obtener todos los usuarios
  getAllUsers: async () => {
    try {
      const q = query(collection(db, USERS_COLLECTION));
      const snapshot = await getDocs(q);
      const seen = new Set();
      return snapshot.docs
        .map(doc => ({ firestoreId: doc.id, ...doc.data() }))
        .filter(user => {
          const key = user.email || user.id;
          if (seen.has(key)) return false;
          seen.add(key);
          return true;
        });
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  // ✅ Obtener usuario por ID
  getUserById: async (userId) => {
    try {
      const docRef = doc(db, USERS_COLLECTION, userId);
      const docSnap = await getDocs(query(collection(db, USERS_COLLECTION), where('id', '==', userId)));
      if (docSnap.empty) {
        throw new Error('Usuario no encontrado');
      }
      return docSnap.docs[0].data();
    } catch (error) {
      console.error('Error fetching user:', error);
      throw error;
    }
  },

  // ✅ Obtener usuarios por rol
  getUsersByRole: async (role) => {
    try {
      const q = query(collection(db, USERS_COLLECTION), where('rol', '==', role));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error('Error fetching users by role:', error);
      throw error;
    }
  },

  // ✅ Crear usuario (Admin crea nuevo usuario)
  createUser: async (userData) => {
    try {
      const {
        email, password, nombre, rol = 'vendedor',
        telefono = '', direccion = '', lat = null, lng = null,
        googleUser = false,
      } = userData;

      let uid = null;

      if (!googleUser) {
        // Crear cuenta en Firebase Auth (usuario con contraseña)
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        uid = userCredential.user.uid;
      }

      // Guardar perfil en Firestore
      // Si es Google user, uid queda pendiente hasta que inicie sesión
      await addDoc(collection(db, USERS_COLLECTION), {
        id: uid || `pending_${email}`,
        email,
        nombre,
        rol,
        telefono,
        direccion,
        lat,
        lng,
        estado: 'activo',
        pendingUidLink: !uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: auth.currentUser?.email || 'sistema',
      });

      return { id: uid || email, email, nombre, rol };
    } catch (error) {
      console.error('Error creating user:', error);
      if (error.code === 'auth/email-already-in-use') {
        throw new Error('Este email ya tiene cuenta. Usa la opción "Ya tiene cuenta de Google".');
      }
      if (error.code === 'auth/weak-password') {
        throw new Error('La contraseña debe tener al menos 6 caracteres');
      }
      throw error;
    }
  },

  // ✅ Actualizar usuario
  updateUser: async (userId, updateData) => {
    try {
      const { nombre, rol, telefono, direccion, lat = null, lng = null, estado } = updateData;

      // Buscar el documento por ID
      const q = query(collection(db, USERS_COLLECTION), where('id', '==', userId));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        throw new Error('Usuario no encontrado');
      }

      const docRef = snapshot.docs[0].ref;

      await updateDoc(docRef, {
        nombre,
        rol,
        telefono,
        direccion,
        lat,
        lng,
        estado,
        updatedAt: serverTimestamp(),
      });

      return {
        id: userId,
        ...updateData,
      };
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  },

  // ✅ Asignar rol a usuario
  assignRole: async (userId, newRole) => {
    try {
      const validRoles = ['admin', 'vendedor', 'cliente', 'gerente'];
      if (!validRoles.includes(newRole)) {
        throw new Error(`Rol inválido. Debe ser uno de: ${validRoles.join(', ')}`);
      }

      const q = query(collection(db, USERS_COLLECTION), where('id', '==', userId));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        throw new Error('Usuario no encontrado');
      }

      const docRef = snapshot.docs[0].ref;

      await updateDoc(docRef, {
        rol: newRole,
        updatedAt: serverTimestamp(),
      });

      return { success: true, message: `Rol actualizado a: ${newRole}` };
    } catch (error) {
      console.error('Error assigning role:', error);
      throw error;
    }
  },

  // ✅ Cambiar estado de usuario (activo/inactivo)
  changeUserStatus: async (userId, newStatus) => {
    try {
      const validStatuses = ['activo', 'inactivo', 'suspendido'];
      if (!validStatuses.includes(newStatus)) {
        throw new Error(`Estado inválido. Debe ser uno de: ${validStatuses.join(', ')}`);
      }

      const q = query(collection(db, USERS_COLLECTION), where('id', '==', userId));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        throw new Error('Usuario no encontrado');
      }

      const docRef = snapshot.docs[0].ref;

      await updateDoc(docRef, {
        estado: newStatus,
        updatedAt: serverTimestamp(),
      });

      return { success: true, message: `Estado actualizado a: ${newStatus}` };
    } catch (error) {
      console.error('Error changing status:', error);
      throw error;
    }
  },

  // ✅ Eliminar usuario
  deleteUser: async (userId) => {
    try {
      // Buscar el documento
      const q = query(collection(db, USERS_COLLECTION), where('id', '==', userId));
      const snapshot = await getDocs(q);

      if (snapshot.empty) {
        throw new Error('Usuario no encontrado');
      }

      const docRef = snapshot.docs[0].ref;

      // Eliminar de Firestore
      await deleteDoc(docRef);

      return { success: true, message: 'Usuario eliminado correctamente' };
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  },

  // ✅ Cambiar contraseña
  changePassword: async (userId, newPassword) => {
    try {
      throw new Error('Para cambiar contraseña, usa Firebase Console');
    } catch (error) {
      console.error('Error changing password:', error);
      throw error;
    }
  },

  // ✅ Crear o vincular perfil al iniciar sesión
  ensureUserProfile: async (firebaseUser) => {
    if (_ensuringProfile) return;
    _ensuringProfile = true;
    try {
      // 1. Buscar por UID
      const qUid = query(collection(db, USERS_COLLECTION), where('id', '==', firebaseUser.uid));
      const snapUid = await getDocs(qUid);
      if (!snapUid.empty) return;

      // 2. Buscar por email (usuarios pre-registrados como Google/externo)
      const qEmail = query(collection(db, USERS_COLLECTION), where('email', '==', firebaseUser.email));
      const snapEmail = await getDocs(qEmail);
      if (!snapEmail.empty) {
        // Vincular el UID real al perfil existente
        await updateDoc(snapEmail.docs[0].ref, {
          id: firebaseUser.uid,
          pendingUidLink: false,
          updatedAt: serverTimestamp(),
        });
        return;
      }

      // 3. Crear perfil nuevo
      await addDoc(collection(db, USERS_COLLECTION), {
        id: firebaseUser.uid,
        email: firebaseUser.email,
        nombre: firebaseUser.displayName || firebaseUser.email.split('@')[0],
        rol: firebaseUser.email === ADMIN_EMAIL ? 'admin' : 'cliente',
        telefono: '',
        direccion: '',
        lat: null,
        lng: null,
        estado: 'activo',
        pendingUidLink: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        createdBy: 'auto',
      });
    } catch (error) {
      console.error('Error ensuring user profile:', error);
    } finally {
      _ensuringProfile = false;
    }
  },
};
