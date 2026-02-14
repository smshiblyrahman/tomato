import { useSelector } from 'react-redux';
import { RootState } from '../../../store/store';
import { Link } from 'react-router-dom';

export default function RestaurantDashboard() {
  const { user } = useSelector((state: RootState) => state.auth);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Restaurant dashboard</h1>
      <p className="text-gray-600 mb-6">Welcome, {user?.firstName}. Manage your restaurant and orders.</p>
      <div className="bg-white rounded-xl shadow-sm p-6">
        <p className="text-gray-500 mb-4">
          Create and manage restaurants via the API (POST /api/v1/restaurants). This dashboard can be extended to list your restaurants, menus, and incoming orders.
        </p>
        <Link to="/" className="text-tomato-600 hover:underline font-medium">
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
