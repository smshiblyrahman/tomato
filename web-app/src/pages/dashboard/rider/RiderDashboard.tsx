import { useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import { Link } from 'react-router-dom';

export default function RiderDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Rider dashboard</h1>
      <p className="text-gray-600 mb-6">Welcome, {user?.firstName}. View and accept delivery requests.</p>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <p className="text-gray-500 mb-4">
          Delivery assignments and live tracking are handled by the delivery service. This dashboard can show your active deliveries and earnings.
        </p>
        <Link to="/" className="text-tomato-600 hover:underline font-medium">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
