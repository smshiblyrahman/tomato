import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { io } from 'socket.io-client';
import { api } from '../../services/api';
import 'leaflet/dist/leaflet.css';

const statusSteps = [
  { key: 'placed', label: 'Order Placed' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'ready', label: 'Ready for Pickup' },
  { key: 'picked_up', label: 'Picked Up' },
  { key: 'on_the_way', label: 'On the Way' },
  { key: 'delivered', label: 'Delivered' },
];

interface Order {
  id: string;
  order_number: string;
  status: string;
  total: number;
  items?: unknown[];
}

export default function OrderTracking() {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [riderLocation, setRiderLocation] = useState<{ latitude: number; longitude: number } | null>(null);

  useEffect(() => {
    if (!orderId) return;
    const load = async () => {
      try {
        const res = await api.orders.get(orderId);
        setOrder((res as { order: Order }).order);
      } catch (err) {
        console.error(err);
      }
    };
    load();
  }, [orderId]);

  useEffect(() => {
    const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3003';
    const s = io(socketUrl);
    s.emit('join_order', orderId);
    s.on('order:updated', (data: { orderId: string; status: string }) => {
      if (data.orderId === orderId) setOrder((prev) => (prev ? { ...prev, status: data.status } : null));
    });
    s.on('tracking:update', (data: { orderId: string; location: { latitude: number; longitude: number } }) => {
      if (data.orderId === orderId) setRiderLocation(data.location);
    });
    return () => {
      s.disconnect();
    };
  }, [orderId]);

  if (!order) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-gray-500">Loading order...</div>
      </div>
    );
  }

  const currentStepIndex = statusSteps.findIndex((s) => s.key === order.status);
  const defaultCenter: [number, number] = [40.7128, -74.006];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Track your order</h1>
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900">Order #{order.order_number}</h2>
        <p className="text-gray-600 mt-1">
          Status: <span className="font-medium text-tomato-600 capitalize">{order.status.replace('_', ' ')}</span>
        </p>
        <p className="text-gray-600 mt-1">Total: ${Number(order.total).toFixed(2)}</p>

        <div className="flex justify-between items-center mt-6 overflow-x-auto gap-2">
          {statusSteps.map((step, index) => (
            <div key={step.key} className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                  index <= currentStepIndex ? 'bg-tomato-500 text-white' : 'bg-gray-200 text-gray-500'
                }`}
              >
                {index < currentStepIndex ? '✓' : index + 1}
              </div>
              <p className="text-xs mt-2 text-center text-gray-600 max-w-[80px]">{step.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden" style={{ height: 400 }}>
        <MapContainer
          center={riderLocation ? [riderLocation.latitude, riderLocation.longitude] : defaultCenter}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {riderLocation && (
            <Marker
              position={[riderLocation.latitude, riderLocation.longitude]}
              icon={L.divIcon({ className: 'custom-marker', html: '🚴' })}
            >
              <Popup>Delivery partner</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
}
