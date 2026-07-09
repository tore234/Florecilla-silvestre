import { useState, useEffect } from 'react';
import { orderService } from '../services/orderService';

export function useOrders() {
  const [orders,  setOrders]  = useState([]);
  const [cortes,  setCortes]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ready = false;

    const unsubOrders = orderService.subscribeOrders(
      (data) => { setOrders(data); if (!ready) { ready = true; setLoading(false); } },
      ()     => setLoading(false)
    );

    const unsubCortes = orderService.subscribeCortes(
      setCortes,
      () => {}
    );

    return () => { unsubOrders(); unsubCortes(); };
  }, []);

  return { orders, cortes, loading };
}
