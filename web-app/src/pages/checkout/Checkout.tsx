import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { clearCart } from '../../store/slices/cartSlice';
import { api } from '../../services/api';

interface Address {
  id: string;
  label: string;
  address_line1: string;
  city: string;
  state: string;
  postal_code: string;
  latitude: number;
  longitude: number;
}

export default function Checkout() {
  const { items, restaurantId } = useSelector((state: RootState) => state.cart);
  const { user, token } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user?.id || !token) return;
    api.users.getAddresses(user.id).then((res) => {
      const addrs = (res as { addresses: Address[] }).addresses;
      setAddresses(addrs);
      if (addrs.length > 0 && !selectedAddressId) setSelectedAddressId(addrs[0].id);
    }).catch(() => setAddresses([]));
  }, [user?.id, token]);

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const deliveryFee = 5;
  const tax = subtotal * 0.18;
  const total = subtotal + deliveryFee + tax;

  const handlePlaceOrder = async () => {
    if (!user?.id || !restaurantId || !selectedAddressId) {
      setError('Please select a delivery address.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const res = await api.orders.create({
        userId: user.id,
        restaurantId,
        deliveryAddressId: selectedAddressId,
        items: items.map((i) => ({
          itemId: i.itemId,
          itemName: i.itemName,
          unitPrice: i.unitPrice,
          quantity: i.quantity,
        })),
        paymentMethod,
      });
      const order = (res as { order: { id: string } }).order;
      dispatch(clearCart());
      navigate(`/orders/${order.id}/track`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>
      {error && (
        <div className="mb-4 bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>
      )}

      <div className="space-y-6">
        <div>
          <h2 className="font-semibold text-gray-900 mb-2">Delivery address</h2>
          {addresses.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No addresses. Add one in your profile or use a default.
            </p>
          ) : (
            <div className="space-y-2">
              {addresses.map((a) => (
                <label key={a.id} className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddressId === a.id}
                    onChange={() => setSelectedAddressId(a.id)}
                    className="mt-1"
                  />
                  <span className="text-gray-700">
                    {a.address_line1}, {a.city}, {a.state} {a.postal_code}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="font-semibold text-gray-900 mb-2">Payment</h2>
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg"
          >
            <option value="cod">Cash on Delivery</option>
            <option value="card">Card</option>
            <option value="upi">UPI</option>
            <option value="wallet">Wallet</option>
          </select>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex justify-between text-gray-600 mb-1">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600 mb-1">
            <span>Delivery</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-gray-600 mb-2">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg pt-2 border-t border-gray-200">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>

        <button
          onClick={handlePlaceOrder}
          disabled={loading || addresses.length === 0}
          className="w-full py-3 bg-tomato-500 hover:bg-tomato-600 text-white font-medium rounded-lg disabled:opacity-50"
        >
          {loading ? 'Placing order...' : 'Place order'}
        </button>
      </div>
    </div>
  );
}
