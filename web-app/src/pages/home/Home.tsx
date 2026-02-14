import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';

interface Restaurant {
  id: string;
  name: string;
  description?: string;
  city: string;
  cuisines: string[];
  price_range: string;
  average_rating: number;
  total_reviews: number;
  delivery_time_min: number;
  delivery_time_max: number;
  logo?: string;
  banner_image?: string;
  featured?: boolean;
}

export default function Home() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        if (search.trim()) {
          const res = await api.restaurants.search(search);
          setRestaurants((res as { restaurants: Restaurant[] }).restaurants);
        } else {
          const res = await api.restaurants.list();
          setRestaurants((res as { restaurants: Restaurant[] }).restaurants);
        }
      } catch (err) {
        console.error(err);
        setRestaurants([]);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [search]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Order food you love
          </h1>
          <p className="text-gray-600 mb-4">
            Discover restaurants and get food delivered to your door.
          </p>
          <input
            type="text"
            placeholder="Search for restaurants or cuisines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-xl px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-tomato-500 focus:border-tomato-500"
          />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm h-64 animate-pulse" />
            ))}
          </div>
        ) : restaurants.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            No restaurants found. Try a different search or add some via the API.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((r) => (
              <Link
                key={r.id}
                to={`/restaurant/${r.id}`}
                className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition"
              >
                <div className="h-40 bg-gray-200 flex items-center justify-center">
                  {r.banner_image ? (
                    <img src={r.banner_image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-4xl">🍽️</span>
                  )}
                </div>
                <div className="p-4">
                  <h2 className="font-semibold text-lg text-gray-900">{r.name}</h2>
                  <p className="text-sm text-gray-500 truncate">{r.description || r.city}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-yellow-500">★</span>
                    <span className="text-sm font-medium">{Number(r.average_rating).toFixed(1)}</span>
                    <span className="text-sm text-gray-400">({r.total_reviews})</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-sm text-gray-500">
                      {r.delivery_time_min}-{r.delivery_time_max} min
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {(r.cuisines || []).slice(0, 3).map((c: string) => (
                      <span
                        key={c}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
