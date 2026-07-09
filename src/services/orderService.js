import {
  collection, addDoc, orderBy, query, onSnapshot,
  doc, updateDoc, deleteDoc, writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import { productService } from './productService';

const ORDERS = 'ordenes';
const CORTES = 'cortes';

export const orderService = {
  /* ── Crear pedido ── */
  logOrder: async ({ productId, productName, categoria, qty, precio, location = null }) => {
    await addDoc(collection(db, ORDERS), {
      productId, productName, categoria, qty, precio,
      total: precio * qty,
      location,
      status: 'pendiente',
      deliveredAt: null,
      timestamp: new Date().toISOString(),
    });
    // Descontar stock automáticamente (best-effort)
    productService.decrementStock(productId, qty).catch(() => {});
  },

  /* ── Actualizar estado ── */
  updateStatus: async (id, status) => {
    await updateDoc(doc(db, ORDERS, id), {
      status,
      deliveredAt: status === 'entregado' ? new Date().toISOString() : null,
    });
  },

  /* ── Eliminar pedidos entregados ── */
  deleteDelivered: async (deliveredOrders) => {
    const batch = writeBatch(db);
    deliveredOrders.forEach(o => batch.delete(doc(db, ORDERS, o.id)));
    await batch.commit();
  },

  /* ── Corte de caja ──
       Guarda snapshot de los entregados, los elimina de ordenes activas. */
  createCorte: async (allOrders) => {
    const delivered = allOrders.filter(o => o.status === 'entregado');
    if (delivered.length === 0) throw new Error('No hay pedidos entregados para el corte');

    const oldest = [...delivered].sort((a, b) => a.timestamp.localeCompare(b.timestamp))[0];

    const corteData = {
      createdAt:        new Date().toISOString(),
      periodStart:      oldest.timestamp,
      periodEnd:        new Date().toISOString(),
      totalOrders:      delivered.length,
      totalRevenue:     delivered.reduce((s, o) => s + (o.total || 0), 0),
      orderSnapshots:   delivered.map(o => ({
        id: o.id,
        productName: o.productName,
        categoria:   o.categoria,
        qty:         o.qty,
        precio:      o.precio,
        total:       o.total,
        timestamp:   o.timestamp,
        deliveredAt: o.deliveredAt,
      })),
    };

    // Guardar el corte
    await addDoc(collection(db, CORTES), corteData);

    // Eliminar los pedidos entregados del listado activo
    const batch = writeBatch(db);
    delivered.forEach(o => batch.delete(doc(db, ORDERS, o.id)));
    await batch.commit();
  },

  /* ── Suscripciones en tiempo real ── */
  subscribeOrders: (onData, onError) => {
    const q = query(collection(db, ORDERS), orderBy('timestamp', 'desc'));
    return onSnapshot(q, snap => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))), onError);
  },

  subscribeCortes: (onData, onError) => {
    const q = query(collection(db, CORTES), orderBy('createdAt', 'desc'));
    return onSnapshot(q, snap => onData(snap.docs.map(d => ({ id: d.id, ...d.data() }))), onError);
  },
};
