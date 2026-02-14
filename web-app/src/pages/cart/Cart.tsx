import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store/store';
import { updateQuantity, removeItem } from '../../store/slices/cartSlice';

export default function Cart() {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
  const deliveryFee = 5;
  const tax = subtotal * 0.18;
  const total = subtotal + deliveryFee + tax;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <p className="text-gray-500 text-lg mb-4">Your cart is empty.</p>
        <Link
          to="/"
          className="px-4 py-2 bg-tomato-500 hover:bg-tomato-600 text-white rounded-lg font-medium"
        >
          Browse restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Your cart</h1>
      <div className="bg-white rounded-xl shadow-sm divide-y">
        {items.map((item) => (
          <div key={item.itemId} className="p-4 flex justify-between items-center">
            <div>
              <h3 className="font-medium text-gray-900">{item.itemName}</h3>
              <p className="text-sm text-gray-500">
                ${Number(item.unitPrice).toFixed(2)} × {item.quantity}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  dispatch(updateQuantity({ itemId: item.itemId, quantity: item.quantity - 1 }))
                }
                className="w-8 h-8 rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                −
              </button>
              <span className="w-8 text-center font-medium">{item.quantity}</span>
              <button
                onClick={() =>
                  dispatch(updateQuantity({ itemId: item.itemId, quantity: item.quantity + 1 }))
                }
                className="w-8 h-8 rounded border border-gray-300 text-gray-600 hover:bg-gray-50"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeItem(item.itemId))}
                className="ml-2 text-red-600 text-sm hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 bg-white rounded-xl shadow-sm p-4 space-y-2">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Delivery fee</span>
          <span>${deliveryFee.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between font-semibold text-lg pt-2 border-t">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
      <div className="mt-6 flex gap-4">
        <Link
          to="/"
          className="flex-1 py-2 border border-gray-300 rounded-lg text-center font-medium text-gray-700 hover:bg-gray-50"
        >
          Continue shopping
        </Link>
        <Link
          to="/checkout"
          className="flex-1 py-2 bg-tomato-500 hover:bg-tomato-600 text-white rounded-lg text-center font-medium"
        >
          Proceed to checkout
        </Link>
      </div>
    </div>
  );
}
