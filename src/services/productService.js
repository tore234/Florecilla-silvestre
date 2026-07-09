import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  runTransaction,
} from 'firebase/firestore';
import { db } from './firebase';

const PRODUCTS_COLLECTION = 'productos';

export const productService = {
  // Obtener todos los productos
  getAllProducts: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, PRODUCTS_COLLECTION));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Obtener productos por categoría
  getProductsByCategory: async (category) => {
    try {
      const q = query(collection(db, PRODUCTS_COLLECTION), where('categoria', '==', category));
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Obtener un producto por ID
  getProductById: async (id) => {
    try {
      const docSnap = await getDoc(doc(db, PRODUCTS_COLLECTION, id));
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      } else {
        throw new Error('Producto no encontrado');
      }
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Crear un nuevo producto
  createProduct: async (productData) => {
    try {
      const docRef = await addDoc(collection(db, PRODUCTS_COLLECTION), {
        ...productData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      return { id: docRef.id, ...productData };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Actualizar un producto
  updateProduct: async (id, productData) => {
    try {
      const productRef = doc(db, PRODUCTS_COLLECTION, id);
      await updateDoc(productRef, {
        ...productData,
        updatedAt: new Date().toISOString(),
      });
      return { id, ...productData };
    } catch (error) {
      throw new Error(error.message);
    }
  },

  // Decrementar stock de forma segura (transacción atómica)
  decrementStock: async (productId, qty) => {
    const ref = doc(db, PRODUCTS_COLLECTION, productId);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) return;
      const newStock = Math.max(0, (snap.data().stock || 0) - qty);
      tx.update(ref, { stock: newStock, updatedAt: new Date().toISOString() });
    });
  },

  // Rellenar stock (suma unidades)
  refillStock: async (productId, addedQty) => {
    const ref = doc(db, PRODUCTS_COLLECTION, productId);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists()) return;
      const newStock = (snap.data().stock || 0) + addedQty;
      tx.update(ref, { stock: newStock, updatedAt: new Date().toISOString() });
    });
  },

  // Eliminar un producto
  deleteProduct: async (id) => {
    try {
      await deleteDoc(doc(db, PRODUCTS_COLLECTION, id));
      return { success: true, id };
    } catch (error) {
      throw new Error(error.message);
    }
  },
};
