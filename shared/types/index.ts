// User Types
export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'restaurant_owner' | 'rider' | 'admin';
  profileImage?: string;
  createdAt: string;
}

export interface Address {
  id: string;
  userId: string;
  label: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}

// Restaurant Types
export interface Restaurant {
  id: string;
  ownerId: string;
  name: string;
  description?: string;
  phone: string;
  email: string;
  addressLine1: string;
  city: string;
  cuisines: string[];
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  averageRating: number;
  totalReviews: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  minimumOrderAmount: number;
  deliveryFee: number;
  isActive: boolean;
  isAcceptingOrders: boolean;
  logo?: string;
  bannerImage?: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  categoryId: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isAvailable: boolean;
  isPopular: boolean;
}

export interface Category {
  id: string;
  restaurantId: string;
  name: string;
  description?: string;
  displayOrder: number;
}

// Order Types
export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'picked_up'
  | 'on_the_way'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 'card' | 'upi' | 'wallet' | 'cod';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface OrderItem {
  id?: string;
  itemId: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  customizations?: Record<string, unknown>;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  restaurantId: string;
  riderId?: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  estimatedDeliveryTime?: string;
  createdAt: string;
}

// Rider Types
export interface Rider {
  id: string;
  userId: string;
  vehicleType: 'bicycle' | 'motorcycle' | 'scooter' | 'car';
  currentLocation?: { latitude: number; longitude: number };
  isOnline: boolean;
  isAvailable: boolean;
  rating: number;
  totalDeliveries: number;
  currentOrderCount: number;
}

// Auth
export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface LoginResponse {
  message: string;
  user: AuthUser;
  token: string;
}
