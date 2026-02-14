import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addItem } from '../../store/slices/cartSlice';
import { api } from '../../services/api';

interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  is_vegetarian: boolean;
  is_popular: boolean;
}

interface Restaurant {
  id: string;
  name: string;
  description?: string;
  city: string;
  cuisines: string[];
  price_range: string;
  average_rating: number;
  delivery_time_min: number;
  delivery_time_max: number;
  minimum_order_amount: number;
}

export default function RestaurantDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const load = async () => {
      try {
        const res = await api.restaurants.get(id);
        const data = res as { restaurant: Restaurant; menuItems: MenuItem[] };
        setRestaurant(data.restaurant);
        setMenuItems(data.menuItems || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  const addToCart = (item: MenuItem) => {
    if (!restaurant) return;
    dispatch(
      addItem({
        itemId: item.id,
        itemName: item.name,
        unitPrice: item.price,
        quantity: 1,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
      })
    );
    navigate('/cart');
  };

  if (loading || !restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
          <p className="text-gray-600 mt-1">{restaurant.description || restaurant.city}</p>
          <div className="flex gap-4 mt-2 text-sm text-gray-500">
            <span>★ {Number(restaurant.average_rating).toFixed(1)}</span>
            <span>{restaurant.delivery_time_min}-{restaurant.delivery_time_max} min</span>
            <span>{restaurant.price_range}</span>
            {(restaurant.cuisines || []).map((c: string) => (
              <span key={c} className="bg-gray-100 px-2 py-0.5 rounded">{c}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 py-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Menu</h2>
        {menuItems.length === 0 ? (
          <p className="text-gray-500">No menu items yet.</p>
        ) : (
          <div className="space-y-4">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-lg shadow-sm p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-medium text-gray-900">{item.name}</h3>
                  {item.description && (
                    <p className="text-sm text-gray-500 mt-1">{item.description}</p>
                  )}
                  <p className="text-tomato-600 font-medium mt-1">${Number(item.price).toFixed(2)}</p>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="px-4 py-2 bg-tomato-500 hover:bg-tomato-600 text-white rounded-lg text-sm font-medium transition"
                >
                  Add to cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
