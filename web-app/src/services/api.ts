const API_BASE = import.meta.env.VITE_API_URL || '/api/v1';

function getToken(): string | null {
  return localStorage.getItem('tomato_token');
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  if (token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }
  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export const api = {
  auth: {
    register: (data: {
      email: string;
      phone: string;
      password: string;
      firstName: string;
      lastName: string;
      role?: string;
    }) => request<{ user: unknown; token: string }>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (email: string, password: string) =>
      request<{ user: unknown; token: string }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  },
  restaurants: {
    list: () => request<{ restaurants: unknown[] }>('/restaurants'),
    get: (id: string) => request<{ restaurant: unknown; categories: unknown[]; menuItems: unknown[] }>(`/restaurants/${id}`),
    search: (q?: string, cuisine?: string) => {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (cuisine) params.set('cuisine', cuisine);
      return request<{ restaurants: unknown[] }>(`/restaurants/search?${params}`);
    },
  },
  orders: {
    create: (data: {
      userId: string;
      restaurantId: string;
      deliveryAddressId: string;
      items: { itemId: string; itemName: string; unitPrice: number; quantity: number }[];
      paymentMethod: string;
      specialInstructions?: string;
    }) => request<{ order: { id: string; orderNumber: string; status: string; total: number } }>('/orders', { method: 'POST', body: JSON.stringify(data) }),
    get: (id: string) => request<{ order: unknown }>(`/orders/${id}`),
    listByUser: (userId: string, status?: string) =>
      request<{ orders: unknown[] }>(`/orders/user/${userId}${status ? `?status=${status}` : ''}`),
    updateStatus: (id: string, status: string, notes?: string) =>
      request<{ order: unknown }>(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status, notes }) }),
  },
  users: {
    get: (id: string) => request<{ user: unknown }>(`/users/${id}`),
    addAddress: (userId: string, data: Record<string, unknown>) =>
      request<{ address: unknown }>(`/users/${userId}/addresses`, { method: 'POST', body: JSON.stringify(data) }),
    getAddresses: (userId: string) => request<{ addresses: unknown[] }>(`/users/${userId}/addresses`),
  },
};
