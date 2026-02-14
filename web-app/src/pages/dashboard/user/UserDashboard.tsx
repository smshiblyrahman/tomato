import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import { api } from '../../../services/api';

interface Order {
  id: string;
  order_number: string;
  status: string;
  total: number;
  created_at: string;
}

export default function UserDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    api.orders.listByUser(user.id).then((res) => {
      setOrders((res as { orders: Order[] }).orders);
    }).catch(() => setOrders([])).finally(() => setLoading(false));
  }, [user?.id]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Hi, {user?.firstName}</h1>
      <p className="text-gray-600 mb-6">Manage your orders and account.</p>

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent orders</h2>
        {loading ? (
          <div className="bg-white rounded-xl shadow-sm p-6 animate-pulse h-32" />
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-6 text-gray-500">
            No orders yet. <Link to="/" className="text-tomato-600 hover:underline">Order food</Link>.
          </div>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 10).map((o) => (
              <Link
                key={o.id}
                to={`/orders/${o.id}/track`}
                className="block bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-900">#{o.order_number}</span>
                  <span className="text-sm text-gray-500 capitalize">{o.status.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600 mt-1">
                  <span>${Number(o.total).toFixed(2)}</span>
                  <span>{new Date(o.created_at).toLocaleDateString()}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
