# Tomato - Food Delivery Platform (Zomato Clone)
## Complete Development Prompt for Cursor IDE

---

## 🎯 Project Overview

Build a full-stack food delivery platform called **"Tomato"** similar to Zomato, with microservices architecture, real-time tracking, and comprehensive features for users, restaurants, and delivery partners.

---

## 📋 Table of Contents

1. [Tech Stack](#tech-stack)
2. [Project Structure](#project-structure)
3. [Microservices Architecture](#microservices-architecture)
4. [Database Schemas](#database-schemas)
5. [Implementation Steps](#implementation-steps)
6. [Feature Requirements](#feature-requirements)
7. [API Endpoints](#api-endpoints)
8. [Real-Time Features](#real-time-features)
9. [Security & Authentication](#security--authentication)
10. [Deployment](#deployment)

---

## 🛠 Tech Stack

### Frontend
- **Web Application**: React 18+ with TypeScript
- **Mobile**: React Native with TypeScript
- **State Management**: Redux Toolkit + RTK Query
- **Styling**: Tailwind CSS + shadcn/ui components
- **Maps**: React-Leaflet / Google Maps API
- **Real-time**: Socket.io-client
- **Form Handling**: React Hook Form + Zod validation
- **Build Tool**: Vite

### Backend Microservices
- **Language**: Node.js with TypeScript
- **Framework**: Express.js / NestJS
- **API Gateway**: Kong / Custom Express Gateway
- **Message Broker**: RabbitMQ
- **Real-time**: Socket.io
- **Authentication**: JWT + Passport.js
- **Validation**: Joi / Zod
- **Documentation**: Swagger / OpenAPI 3.0

### Databases
- **Primary Database**: PostgreSQL (Users, Orders, Restaurants)
- **Cache Layer**: Redis (Sessions, Real-time data)
- **Search Engine**: Elasticsearch (Restaurant search)
- **NoSQL**: MongoDB (Logs, Analytics, Reviews)

### DevOps & Infrastructure
- **Containerization**: Docker + Docker Compose
- **Orchestration**: Kubernetes (optional)
- **Cloud**: AWS / DigitalOcean
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana
- **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)

### Third-Party Integrations
- **Payment**: Stripe / Razorpay
- **SMS/Email**: Twilio / SendGrid
- **Maps**: Google Maps API / OpenStreetMap
- **Storage**: AWS S3 / Cloudinary
- **Push Notifications**: Firebase Cloud Messaging

---

## 📁 Project Structure

```
tomato/
├── services/
│   ├── api-gateway/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── middleware/
│   │   │   ├── routes/
│   │   │   ├── utils/
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── user-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   ├── utils/
│   │   │   ├── validators/
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── restaurant-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── order-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   ├── rabbitmq/
│   │   │   │   ├── consumer.ts
│   │   │   │   └── producer.ts
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── delivery-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   ├── algorithms/
│   │   │   │   ├── rider-assignment.ts
│   │   │   │   └── route-optimization.ts
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── payment-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   ├── integrations/
│   │   │   │   ├── stripe.ts
│   │   │   │   └── razorpay.ts
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── notification-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── services/
│   │   │   ├── templates/
│   │   │   ├── integrations/
│   │   │   │   ├── email.ts
│   │   │   │   ├── sms.ts
│   │   │   │   └── push.ts
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   ├── search-service/
│   │   ├── src/
│   │   │   ├── controllers/
│   │   │   ├── elasticsearch/
│   │   │   │   ├── indexing.ts
│   │   │   │   └── queries.ts
│   │   │   ├── routes/
│   │   │   └── server.ts
│   │   ├── Dockerfile
│   │   └── package.json
│   │
│   └── analytics-service/
│       ├── src/
│       │   ├── controllers/
│       │   ├── models/
│       │   ├── services/
│       │   └── server.ts
│       ├── Dockerfile
│       └── package.json
│
├── web-app/
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── user/
│   │   │   ├── restaurant/
│   │   │   └── rider/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   ├── home/
│   │   │   ├── restaurant/
│   │   │   ├── cart/
│   │   │   ├── checkout/
│   │   │   ├── orders/
│   │   │   ├── dashboard/
│   │   │   │   ├── user/
│   │   │   │   ├── restaurant/
│   │   │   │   └── rider/
│   │   │   └── admin/
│   │   ├── store/
│   │   │   ├── slices/
│   │   │   └── store.ts
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── Dockerfile
│   └── package.json
│
├── mobile-app/
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── navigation/
│   │   ├── store/
│   │   ├── services/
│   │   └── App.tsx
│   └── package.json
│
├── shared/
│   ├── types/
│   ├── constants/
│   └── utils/
│
├── infrastructure/
│   ├── docker/
│   │   └── docker-compose.yml
│   ├── kubernetes/
│   │   ├── deployments/
│   │   ├── services/
│   │   └── ingress/
│   ├── terraform/
│   └── scripts/
│
├── docs/
│   ├── api/
│   ├── architecture/
│   └── setup/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── .env.example
├── README.md
└── package.json
```

---

## 🏗 Microservices Architecture

### 1. API Gateway
**Purpose**: Single entry point for all client requests, handles routing, authentication, rate limiting, and load balancing.

**Responsibilities**:
- Request routing to appropriate microservices
- JWT token validation
- Rate limiting and throttling
- Request/response transformation
- API versioning
- CORS handling
- Logging and monitoring

**Technologies**: Express.js/NestJS, Redis for rate limiting

**Port**: 3000

---

### 2. User Service
**Purpose**: Manages user authentication, registration, profiles, and preferences.

**Responsibilities**:
- User registration and login
- Profile management
- Address management
- User preferences
- Authentication token generation
- Password reset
- User roles (Customer, Restaurant Owner, Rider, Admin)

**Database**: PostgreSQL (users, addresses, preferences)

**Port**: 3001

**Key Features**:
- OAuth 2.0 integration (Google, Facebook)
- Email verification
- Phone OTP verification
- Multi-factor authentication
- User sessions in Redis

---

### 3. Restaurant Service
**Purpose**: Manages restaurant data, menus, categories, and business operations.

**Responsibilities**:
- Restaurant onboarding
- Menu management (items, categories, variants, addons)
- Operating hours and holidays
- Restaurant ratings and reviews
- Cuisine types and tags
- Restaurant images and gallery
- Availability status (open/closed)
- Commission rates

**Database**: PostgreSQL (restaurants, menus, categories, items)

**Port**: 3002

**Key Features**:
- Multi-outlet support
- Dynamic pricing
- Item variants and customizations
- Dietary tags (veg, non-veg, vegan, gluten-free)
- Popular items tracking

---

### 4. Order Service
**Purpose**: Core service for order lifecycle management.

**Responsibilities**:
- Order creation and validation
- Order status management (placed, confirmed, preparing, ready, picked_up, delivered, cancelled)
- Order history
- Cart management
- Coupon/discount validation
- Order analytics
- Order tracking
- Refund processing

**Database**: PostgreSQL (orders, order_items, coupons)

**Message Queue**: RabbitMQ for order events

**Port**: 3003

**RabbitMQ Exchanges**:
- `order.placed` - New order created
- `order.confirmed` - Restaurant confirmed
- `order.ready` - Food ready for pickup
- `order.picked_up` - Rider picked up
- `order.delivered` - Order delivered
- `order.cancelled` - Order cancelled

**Key Features**:
- Real-time order updates via Socket.io
- Automatic rider assignment
- Order preparation time estimation
- Multi-item orders from same restaurant

---

### 5. Delivery Service
**Purpose**: Manages delivery partners, assignments, and route optimization.

**Responsibilities**:
- Rider registration and onboarding
- Rider availability management
- Automatic rider assignment algorithm
- Route optimization
- Real-time location tracking
- Delivery analytics
- Earnings calculation
- Rider ratings

**Database**: PostgreSQL (riders, deliveries, earnings)

**Port**: 3004

**Key Features**:
- Intelligent rider assignment (proximity, availability, ratings)
- Real-time GPS tracking via Socket.io
- Route optimization using Google Directions API
- Multi-order pickup support
- Heatmap for demand zones

**Assignment Algorithm**:
```
1. Find available riders within 5km radius
2. Filter by current capacity (max 3 orders)
3. Calculate score: (proximity_score * 0.4) + (rating_score * 0.3) + (acceptance_rate * 0.3)
4. Assign to highest-scoring rider
5. Fallback to expanding radius if no riders available
```

---

### 6. Payment Service
**Purpose**: Handles all payment transactions, refunds, and wallet management.

**Responsibilities**:
- Payment processing (card, wallet, UPI, COD)
- Payment gateway integration
- Wallet management
- Refund processing
- Payment verification
- Transaction history
- Invoice generation
- Payout to restaurants and riders

**Database**: PostgreSQL (transactions, wallets, payouts)

**Port**: 3005

**Integrations**:
- Stripe for card payments
- Razorpay for UPI and wallets
- Webhook handling for payment confirmation

**Key Features**:
- Secure payment tokenization
- PCI DSS compliance
- Automatic retry for failed payments
- Split payments (commission deduction)
- Daily/weekly payout schedules

---

### 7. Notification Service
**Purpose**: Sends notifications via email, SMS, and push notifications.

**Responsibilities**:
- Email notifications
- SMS notifications
- Push notifications
- In-app notifications
- Notification templates
- Notification preferences
- Delivery status tracking

**Database**: MongoDB (notifications, templates)

**Port**: 3006

**Message Queue**: RabbitMQ consumer for async notifications

**Notification Types**:
- Order confirmation
- Order status updates
- Payment confirmation
- Promotional campaigns
- Rider assignment
- Delivery updates
- Account updates

**Integrations**:
- SendGrid for emails
- Twilio for SMS
- Firebase Cloud Messaging for push

---

### 8. Search Service
**Purpose**: Provides fast and relevant restaurant search with filters.

**Responsibilities**:
- Restaurant indexing
- Full-text search
- Geo-spatial search
- Filter by cuisine, rating, price, delivery time
- Autocomplete suggestions
- Trending searches
- Search analytics

**Database**: Elasticsearch

**Port**: 3007

**Search Features**:
- Multi-field search (name, cuisine, dish)
- Fuzzy matching for typos
- Boost popular restaurants
- Location-based ranking
- Real-time indexing

**Elasticsearch Mapping**:
```json
{
  "restaurants": {
    "properties": {
      "name": { "type": "text", "boost": 2.0 },
      "description": { "type": "text" },
      "cuisines": { "type": "keyword" },
      "location": { "type": "geo_point" },
      "rating": { "type": "float" },
      "delivery_time": { "type": "integer" },
      "price_range": { "type": "keyword" },
      "is_open": { "type": "boolean" }
    }
  }
}
```

---

### 9. Analytics Service
**Purpose**: Collects and analyzes business metrics and user behavior.

**Responsibilities**:
- Order analytics (volume, revenue, trends)
- Restaurant performance metrics
- User behavior tracking
- Rider efficiency metrics
- Revenue reports
- Dashboard data aggregation
- Predictive analytics

**Database**: MongoDB (events, metrics)

**Port**: 3008

**Key Metrics**:
- Daily active users (DAU)
- Order conversion rate
- Average order value (AOV)
- Customer lifetime value (CLV)
- Restaurant performance
- Rider efficiency
- Peak hours analysis

---

## 🗄 Database Schemas

### PostgreSQL Schemas

#### User Service Database

```sql
-- Users Table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('customer', 'restaurant_owner', 'rider', 'admin')),
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    profile_image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Addresses Table
CREATE TABLE addresses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    label VARCHAR(50) NOT NULL, -- 'home', 'work', 'other'
    address_line1 VARCHAR(255) NOT NULL,
    address_line2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    country VARCHAR(100) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Preferences Table
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    notifications_enabled BOOLEAN DEFAULT TRUE,
    email_notifications BOOLEAN DEFAULT TRUE,
    sms_notifications BOOLEAN DEFAULT TRUE,
    push_notifications BOOLEAN DEFAULT TRUE,
    dietary_preferences JSONB, -- ['vegetarian', 'vegan', etc.]
    favorite_cuisines JSONB, -- ['italian', 'chinese', etc.]
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_addresses_user_id ON addresses(user_id);
```

#### Restaurant Service Database

```sql
-- Restaurants Table
CREATE TABLE restaurants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    address_line1 VARCHAR(255) NOT NULL,
    address_line2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    postal_code VARCHAR(20) NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    logo VARCHAR(500),
    banner_image VARCHAR(500),
    cuisines JSONB NOT NULL, -- ['italian', 'pizza', etc.]
    price_range VARCHAR(10) CHECK (price_range IN ('$', '$$', '$$$', '$$$$')),
    average_rating DECIMAL(3, 2) DEFAULT 0.00,
    total_reviews INTEGER DEFAULT 0,
    delivery_time_min INTEGER NOT NULL, -- in minutes
    delivery_time_max INTEGER NOT NULL,
    minimum_order_amount DECIMAL(10, 2) DEFAULT 0.00,
    delivery_fee DECIMAL(10, 2) DEFAULT 0.00,
    commission_rate DECIMAL(5, 2) DEFAULT 20.00, -- percentage
    is_active BOOLEAN DEFAULT TRUE,
    is_accepting_orders BOOLEAN DEFAULT TRUE,
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Operating Hours Table
CREATE TABLE restaurant_hours (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
    day_of_week INTEGER NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6), -- 0=Sunday
    open_time TIME NOT NULL,
    close_time TIME NOT NULL,
    is_closed BOOLEAN DEFAULT FALSE
);

-- Categories Table
CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Menu Items Table
CREATE TABLE menu_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image VARCHAR(500),
    is_vegetarian BOOLEAN DEFAULT FALSE,
    is_vegan BOOLEAN DEFAULT FALSE,
    is_gluten_free BOOLEAN DEFAULT FALSE,
    spice_level VARCHAR(20) CHECK (spice_level IN ('mild', 'medium', 'hot', 'extra_hot')),
    calories INTEGER,
    preparation_time INTEGER, -- in minutes
    is_available BOOLEAN DEFAULT TRUE,
    is_popular BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Item Variants Table (size, crust type, etc.)
CREATE TABLE item_variants (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    item_id UUID REFERENCES menu_items(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL, -- 'Small', 'Medium', 'Large'
    price_adjustment DECIMAL(10, 2) DEFAULT 0.00,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Addons Table (extra cheese, toppings, etc.)
CREATE TABLE addons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    is_available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Item Addons Junction Table
CREATE TABLE item_addons (
    item_id UUID REFERENCES menu_items(id) ON DELETE CASCADE,
    addon_id UUID REFERENCES addons(id) ON DELETE CASCADE,
    PRIMARY KEY (item_id, addon_id)
);

-- Reviews Table
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    restaurant_id UUID REFERENCES restaurants(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    order_id UUID, -- Will reference orders table
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    food_rating INTEGER CHECK (food_rating >= 1 AND food_rating <= 5),
    delivery_rating INTEGER CHECK (delivery_rating >= 1 AND delivery_rating <= 5),
    images JSONB, -- Array of image URLs
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, order_id)
);

CREATE INDEX idx_restaurants_location ON restaurants USING GIST (
    ll_to_earth(latitude, longitude)
);
CREATE INDEX idx_restaurants_cuisines ON restaurants USING GIN (cuisines);
CREATE INDEX idx_menu_items_restaurant ON menu_items(restaurant_id);
CREATE INDEX idx_reviews_restaurant ON reviews(restaurant_id);
```

#### Order Service Database

```sql
-- Orders Table
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_number VARCHAR(50) UNIQUE NOT NULL,
    user_id UUID NOT NULL,
    restaurant_id UUID NOT NULL,
    delivery_address_id UUID NOT NULL,
    rider_id UUID,
    status VARCHAR(50) NOT NULL DEFAULT 'placed' CHECK (
        status IN ('placed', 'confirmed', 'preparing', 'ready', 'picked_up', 'on_the_way', 'delivered', 'cancelled')
    ),
    subtotal DECIMAL(10, 2) NOT NULL,
    delivery_fee DECIMAL(10, 2) NOT NULL,
    tax DECIMAL(10, 2) NOT NULL,
    discount DECIMAL(10, 2) DEFAULT 0.00,
    total DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL CHECK (
        payment_method IN ('card', 'upi', 'wallet', 'cod')
    ),
    payment_status VARCHAR(50) DEFAULT 'pending' CHECK (
        payment_status IN ('pending', 'completed', 'failed', 'refunded')
    ),
    special_instructions TEXT,
    estimated_delivery_time TIMESTAMP,
    actual_delivery_time TIMESTAMP,
    restaurant_commission DECIMAL(10, 2),
    rider_earnings DECIMAL(10, 2),
    cancellation_reason TEXT,
    cancelled_by VARCHAR(50), -- 'user', 'restaurant', 'rider', 'admin'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Order Items Table
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    item_id UUID NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    variant_id UUID,
    variant_name VARCHAR(100),
    customizations JSONB, -- Selected addons/modifications
    special_instructions TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Coupons Table
CREATE TABLE coupons (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    discount_type VARCHAR(20) NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
    discount_value DECIMAL(10, 2) NOT NULL,
    max_discount DECIMAL(10, 2),
    min_order_amount DECIMAL(10, 2) DEFAULT 0.00,
    usage_limit INTEGER,
    usage_count INTEGER DEFAULT 0,
    valid_from TIMESTAMP NOT NULL,
    valid_until TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    applicable_to VARCHAR(50) DEFAULT 'all' CHECK (
        applicable_to IN ('all', 'first_order', 'specific_restaurants')
    ),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Coupons Usage Table
CREATE TABLE user_coupon_usage (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    coupon_id UUID REFERENCES coupons(id) ON DELETE CASCADE,
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    discount_amount DECIMAL(10, 2) NOT NULL,
    used_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, coupon_id, order_id)
);

-- Order Status History Table
CREATE TABLE order_status_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
    status VARCHAR(50) NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_restaurant ON orders(restaurant_id);
CREATE INDEX idx_orders_rider ON orders(rider_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX idx_coupons_code ON coupons(code);
```

#### Delivery Service Database

```sql
-- Riders Table
CREATE TABLE riders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    vehicle_type VARCHAR(50) NOT NULL CHECK (
        vehicle_type IN ('bicycle', 'motorcycle', 'scooter', 'car')
    ),
    vehicle_number VARCHAR(50) NOT NULL,
    driving_license VARCHAR(100),
    insurance_number VARCHAR(100),
    aadhar_number VARCHAR(20), -- or other ID
    pan_number VARCHAR(20),
    bank_account_number VARCHAR(50),
    ifsc_code VARCHAR(20),
    current_latitude DECIMAL(10, 8),
    current_longitude DECIMAL(11, 8),
    is_online BOOLEAN DEFAULT FALSE,
    is_available BOOLEAN DEFAULT FALSE,
    is_verified BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3, 2) DEFAULT 5.00,
    total_deliveries INTEGER DEFAULT 0,
    completed_deliveries INTEGER DEFAULT 0,
    acceptance_rate DECIMAL(5, 2) DEFAULT 100.00,
    current_order_count INTEGER DEFAULT 0,
    max_orders INTEGER DEFAULT 3,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Deliveries Table
CREATE TABLE deliveries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID UNIQUE NOT NULL,
    rider_id UUID REFERENCES riders(id) ON DELETE SET NULL,
    pickup_latitude DECIMAL(10, 8) NOT NULL,
    pickup_longitude DECIMAL(11, 8) NOT NULL,
    delivery_latitude DECIMAL(10, 8) NOT NULL,
    delivery_longitude DECIMAL(11, 8) NOT NULL,
    distance_km DECIMAL(10, 2),
    estimated_duration_minutes INTEGER,
    actual_duration_minutes INTEGER,
    status VARCHAR(50) DEFAULT 'assigned' CHECK (
        status IN ('assigned', 'accepted', 'arrived_at_restaurant', 'picked_up', 'in_transit', 'delivered', 'cancelled')
    ),
    picked_up_at TIMESTAMP,
    delivered_at TIMESTAMP,
    rider_earnings DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rider Earnings Table
CREATE TABLE rider_earnings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rider_id UUID REFERENCES riders(id) ON DELETE CASCADE,
    delivery_id UUID REFERENCES deliveries(id) ON DELETE CASCADE,
    base_earning DECIMAL(10, 2) NOT NULL,
    distance_earning DECIMAL(10, 2) DEFAULT 0.00,
    surge_earning DECIMAL(10, 2) DEFAULT 0.00,
    tip DECIMAL(10, 2) DEFAULT 0.00,
    total_earning DECIMAL(10, 2) NOT NULL,
    payout_status VARCHAR(50) DEFAULT 'pending' CHECK (
        payout_status IN ('pending', 'processed', 'paid')
    ),
    payout_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Rider Location History Table
CREATE TABLE rider_location_history (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    rider_id UUID REFERENCES riders(id) ON DELETE CASCADE,
    delivery_id UUID,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_riders_user_id ON riders(user_id);
CREATE INDEX idx_riders_location ON riders USING GIST (
    ll_to_earth(current_latitude, current_longitude)
);
CREATE INDEX idx_deliveries_order ON deliveries(order_id);
CREATE INDEX idx_deliveries_rider ON deliveries(rider_id);
```

#### Payment Service Database

```sql
-- Transactions Table
CREATE TABLE transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id UUID UNIQUE NOT NULL,
    user_id UUID NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL,
    payment_gateway VARCHAR(50), -- 'stripe', 'razorpay', etc.
    gateway_transaction_id VARCHAR(255),
    status VARCHAR(50) DEFAULT 'pending' CHECK (
        status IN ('pending', 'processing', 'completed', 'failed', 'refunded')
    ),
    failure_reason TEXT,
    metadata JSONB, -- Additional payment details
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Wallets Table
CREATE TABLE wallets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID UNIQUE NOT NULL,
    balance DECIMAL(10, 2) DEFAULT 0.00,
    currency VARCHAR(10) DEFAULT 'USD',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Wallet Transactions Table
CREATE TABLE wallet_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    wallet_id UUID REFERENCES wallets(id) ON DELETE CASCADE,
    transaction_type VARCHAR(50) NOT NULL CHECK (
        transaction_type IN ('credit', 'debit', 'refund')
    ),
    amount DECIMAL(10, 2) NOT NULL,
    balance_after DECIMAL(10, 2) NOT NULL,
    reference_id UUID, -- Order ID or transaction ID
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Refunds Table
CREATE TABLE refunds (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    transaction_id UUID REFERENCES transactions(id) ON DELETE CASCADE,
    order_id UUID NOT NULL,
    refund_amount DECIMAL(10, 2) NOT NULL,
    reason TEXT,
    status VARCHAR(50) DEFAULT 'pending' CHECK (
        status IN ('pending', 'processing', 'completed', 'failed')
    ),
    gateway_refund_id VARCHAR(255),
    processed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payouts Table (for restaurants and riders)
CREATE TABLE payouts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    recipient_id UUID NOT NULL,
    recipient_type VARCHAR(50) NOT NULL CHECK (recipient_type IN ('restaurant', 'rider')),
    amount DECIMAL(10, 2) NOT NULL,
    payout_period_start DATE NOT NULL,
    payout_period_end DATE NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (
        status IN ('pending', 'processing', 'completed', 'failed')
    ),
    bank_transfer_id VARCHAR(255),
    processed_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_order ON transactions(order_id);
CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_wallet_transactions_wallet ON wallet_transactions(wallet_id);
```

### MongoDB Schemas

#### Notification Service

```javascript
// Notifications Collection
{
  _id: ObjectId,
  user_id: String,
  type: String, // 'email', 'sms', 'push', 'in_app'
  category: String, // 'order_update', 'promotion', 'account', etc.
  title: String,
  message: String,
  data: Object, // Additional data
  status: String, // 'pending', 'sent', 'failed', 'read'
  sent_at: Date,
  read_at: Date,
  created_at: Date
}

// Templates Collection
{
  _id: ObjectId,
  name: String,
  type: String, // 'email', 'sms', 'push'
  subject: String, // For emails
  body: String, // Template with placeholders
  variables: Array, // List of required variables
  is_active: Boolean,
  created_at: Date,
  updated_at: Date
}
```

#### Analytics Service

```javascript
// Events Collection
{
  _id: ObjectId,
  event_type: String, // 'page_view', 'order_placed', 'search', etc.
  user_id: String,
  session_id: String,
  properties: Object, // Event-specific data
  timestamp: Date,
  ip_address: String,
  user_agent: String,
  referrer: String
}

// Daily Metrics Collection
{
  _id: ObjectId,
  date: Date,
  metric_type: String, // 'orders', 'revenue', 'users', etc.
  total_orders: Number,
  total_revenue: Number,
  new_users: Number,
  active_users: Number,
  average_order_value: Number,
  conversion_rate: Number,
  created_at: Date
}
```

### Redis Data Structures

```javascript
// User Sessions
Key: `session:${userId}`
Type: Hash
TTL: 7 days
Fields: {
  user_id,
  email,
  role,
  created_at,
  last_activity
}

// Active Orders Cache
Key: `order:${orderId}`
Type: Hash
TTL: 24 hours
Fields: {
  order_id,
  status,
  user_id,
  restaurant_id,
  rider_id,
  estimated_delivery_time
}

// Rider Location Cache
Key: `rider:location:${riderId}`
Type: GeoHash
TTL: 5 minutes
Fields: {
  latitude,
  longitude,
  timestamp
}

// Rate Limiting
Key: `ratelimit:${userId}:${endpoint}`
Type: String (counter)
TTL: 1 minute
```

---

## 📝 Implementation Steps

### Phase 1: Project Setup & Infrastructure (Week 1)

#### Step 1.1: Initialize Monorepo
```bash
# Create root directory
mkdir tomato && cd tomato
npm init -y

# Install workspace dependencies
npm install -D typescript @types/node ts-node nodemon concurrently

# Setup TypeScript config
npx tsc --init
```

Create `package.json` with workspaces:
```json
{
  "name": "tomato",
  "private": true,
  "workspaces": [
    "services/*",
    "web-app",
    "mobile-app",
    "shared"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev:*\"",
    "dev:gateway": "npm run dev --workspace=services/api-gateway",
    "dev:user": "npm run dev --workspace=services/user-service",
    "dev:restaurant": "npm run dev --workspace=services/restaurant-service",
    "dev:order": "npm run dev --workspace=services/order-service",
    "dev:delivery": "npm run dev --workspace=services/delivery-service",
    "dev:payment": "npm run dev --workspace=services/payment-service",
    "dev:notification": "npm run dev --workspace=services/notification-service",
    "dev:search": "npm run dev --workspace=services/search-service",
    "dev:analytics": "npm run dev --workspace=services/analytics-service",
    "dev:web": "npm run dev --workspace=web-app"
  }
}
```

#### Step 1.2: Setup Docker Infrastructure
Create `infrastructure/docker/docker-compose.yml`:

```yaml
version: '3.8'

services:
  # PostgreSQL
  postgres:
    image: postgres:15-alpine
    container_name: tomato-postgres
    environment:
      POSTGRES_USER: tomato
      POSTGRES_PASSWORD: tomato123
      POSTGRES_DB: tomato
    ports:
      - "5432:5432"
    volumes:
      - postgres-data:/var/lib/postgresql/data
      - ./init-scripts:/docker-entrypoint-initdb.d
    networks:
      - tomato-network

  # MongoDB
  mongodb:
    image: mongo:7
    container_name: tomato-mongodb
    environment:
      MONGO_INITDB_ROOT_USERNAME: tomato
      MONGO_INITDB_ROOT_PASSWORD: tomato123
    ports:
      - "27017:27017"
    volumes:
      - mongodb-data:/data/db
    networks:
      - tomato-network

  # Redis
  redis:
    image: redis:7-alpine
    container_name: tomato-redis
    ports:
      - "6379:6379"
    volumes:
      - redis-data:/data
    networks:
      - tomato-network

  # RabbitMQ
  rabbitmq:
    image: rabbitmq:3-management-alpine
    container_name: tomato-rabbitmq
    environment:
      RABBITMQ_DEFAULT_USER: tomato
      RABBITMQ_DEFAULT_PASS: tomato123
    ports:
      - "5672:5672"    # AMQP
      - "15672:15672"  # Management UI
    volumes:
      - rabbitmq-data:/var/lib/rabbitmq
    networks:
      - tomato-network

  # Elasticsearch
  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.11.0
    container_name: tomato-elasticsearch
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
      - "ES_JAVA_OPTS=-Xms512m -Xmx512m"
    ports:
      - "9200:9200"
    volumes:
      - elasticsearch-data:/usr/share/elasticsearch/data
    networks:
      - tomato-network

  # Kibana
  kibana:
    image: docker.elastic.co/kibana/kibana:8.11.0
    container_name: tomato-kibana
    ports:
      - "5601:5601"
    environment:
      ELASTICSEARCH_HOSTS: http://elasticsearch:9200
    depends_on:
      - elasticsearch
    networks:
      - tomato-network

volumes:
  postgres-data:
  mongodb-data:
  redis-data:
  rabbitmq-data:
  elasticsearch-data:

networks:
  tomato-network:
    driver: bridge
```

#### Step 1.3: Create Shared Types
Create `shared/types/index.ts`:

```typescript
// User Types
export interface User {
  id: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'restaurant_owner' | 'rider' | 'admin';
  profileImage?: string;
  createdAt: Date;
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
  address: Address;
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

// Order Types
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
  estimatedDeliveryTime?: Date;
  createdAt: Date;
}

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
  id: string;
  orderId: string;
  itemId: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

// Rider Types
export interface Rider {
  id: string;
  userId: string;
  vehicleType: 'bicycle' | 'motorcycle' | 'scooter' | 'car';
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
  isOnline: boolean;
  isAvailable: boolean;
  rating: number;
  totalDeliveries: number;
  currentOrderCount: number;
}

// Socket Events
export interface SocketEvents {
  // Order events
  'order:placed': Order;
  'order:updated': Order;
  'order:cancelled': Order;
  
  // Rider events
  'rider:location': { riderId: string; latitude: number; longitude: number };
  'rider:assigned': { orderId: string; riderId: string };
  
  // Tracking events
  'tracking:update': { orderId: string; location: { latitude: number; longitude: number } };
}
```

---

### Phase 2: Core Services Development (Week 2-4)

#### Step 2.1: API Gateway

Create `services/api-gateway/src/server.ts`:

```typescript
import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { authenticateToken } from './middleware/auth';
import { errorHandler } from './middleware/errorHandler';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 100, // 100 requests per minute
  message: 'Too many requests from this IP'
});
app.use(limiter);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Service routes with proxy
const services = {
  user: process.env.USER_SERVICE_URL || 'http://localhost:3001',
  restaurant: process.env.RESTAURANT_SERVICE_URL || 'http://localhost:3002',
  order: process.env.ORDER_SERVICE_URL || 'http://localhost:3003',
  delivery: process.env.DELIVERY_SERVICE_URL || 'http://localhost:3004',
  payment: process.env.PAYMENT_SERVICE_URL || 'http://localhost:3005',
  notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3006',
  search: process.env.SEARCH_SERVICE_URL || 'http://localhost:3007',
  analytics: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3008'
};

// Public routes (no auth required)
app.use('/api/v1/auth', createProxyMiddleware({
  target: services.user,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/auth': '/auth' }
}));

app.use('/api/v1/restaurants/search', createProxyMiddleware({
  target: services.search,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/restaurants/search': '/search' }
}));

// Protected routes (auth required)
app.use('/api/v1/users', authenticateToken, createProxyMiddleware({
  target: services.user,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/users': '/users' }
}));

app.use('/api/v1/restaurants', authenticateToken, createProxyMiddleware({
  target: services.restaurant,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/restaurants': '/restaurants' }
}));

app.use('/api/v1/orders', authenticateToken, createProxyMiddleware({
  target: services.order,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/orders': '/orders' }
}));

app.use('/api/v1/delivery', authenticateToken, createProxyMiddleware({
  target: services.delivery,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/delivery': '/delivery' }
}));

app.use('/api/v1/payments', authenticateToken, createProxyMiddleware({
  target: services.payment,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/payments': '/payments' }
}));

app.use('/api/v1/analytics', authenticateToken, createProxyMiddleware({
  target: services.analytics,
  changeOrigin: true,
  pathRewrite: { '^/api/v1/analytics': '/analytics' }
}));

// Error handling
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
});
```

Create `services/api-gateway/src/middleware/auth.ts`:

```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    role: string;
  };
}

export const authenticateToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }

    // Check if token is blacklisted
    const isBlacklisted = await redis.get(`blacklist:${token}`);
    if (isBlacklisted) {
      return res.status(401).json({ error: 'Token has been revoked' });
    }

    // Verify token
    jwt.verify(token, JWT_SECRET, (err, decoded: any) => {
      if (err) {
        return res.status(403).json({ error: 'Invalid or expired token' });
      }

      req.user = {
        id: decoded.id,
        email: decoded.email,
        role: decoded.role
      };

      next();
    });
  } catch (error) {
    return res.status(500).json({ error: 'Authentication failed' });
  }
};

export const authorizeRoles = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        error: 'You do not have permission to access this resource' 
      });
    }

    next();
  };
};
```

#### Step 2.2: User Service

Create `services/user-service/src/server.ts`:

```typescript
import express from 'express';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import Redis from 'ioredis';

const app = express();
const PORT = process.env.PORT || 3001;

// Database connection
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123'
});

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

app.use(express.json());

// Register endpoint
app.post('/auth/register', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { email, phone, password, firstName, lastName, role } = req.body;

    // Validate required fields
    if (!email || !phone || !password || !firstName || !lastName) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Check if user exists
    const userExists = await client.query(
      'SELECT id FROM users WHERE email = $1 OR phone = $2',
      [email, phone]
    );

    if (userExists.rows.length > 0) {
      return res.status(409).json({ error: 'User already exists' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Insert user
    const result = await client.query(
      `INSERT INTO users (email, phone, password_hash, first_name, last_name, role)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, email, phone, first_name, last_name, role, created_at`,
      [email, phone, passwordHash, firstName, lastName, role || 'customer']
    );

    const user = result.rows[0];

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    // Store session in Redis
    await redis.setex(
      `session:${user.id}`,
      7 * 24 * 60 * 60, // 7 days
      JSON.stringify({ userId: user.id, email: user.email, role: user.role })
    );

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed' });
  } finally {
    client.release();
  }
});

// Login endpoint
app.post('/auth/login', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Get user
    const result = await client.query(
      `SELECT id, email, phone, password_hash, first_name, last_name, role, is_active
       FROM users WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = result.rows[0];

    if (!user.is_active) {
      return res.status(403).json({ error: 'Account is deactivated' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    // Store session in Redis
    await redis.setex(
      `session:${user.id}`,
      7 * 24 * 60 * 60,
      JSON.stringify({ userId: user.id, email: user.email, role: user.role })
    );

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.role
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  } finally {
    client.release();
  }
});

// Get user profile
app.get('/users/:id', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { id } = req.params;

    const result = await client.query(
      `SELECT id, email, phone, first_name, last_name, role, profile_image, created_at
       FROM users WHERE id = $1`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: result.rows[0] });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  } finally {
    client.release();
  }
});

// Add address
app.post('/users/:id/addresses', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { id } = req.params;
    const { label, addressLine1, addressLine2, city, state, postalCode, latitude, longitude } = req.body;

    const result = await client.query(
      `INSERT INTO addresses (user_id, label, address_line1, address_line2, city, state, postal_code, latitude, longitude)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`,
      [id, label, addressLine1, addressLine2, city, state, postalCode, latitude, longitude]
    );

    res.status(201).json({ address: result.rows[0] });
  } catch (error) {
    console.error('Add address error:', error);
    res.status(500).json({ error: 'Failed to add address' });
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`👤 User Service running on port ${PORT}`);
});
```

#### Step 2.3: Order Service with RabbitMQ

Create `services/order-service/src/rabbitmq/connection.ts`:

```typescript
import amqp, { Connection, Channel } from 'amqplib';

let connection: Connection | null = null;
let channel: Channel | null = null;

const RABBITMQ_URL = process.env.RABBITMQ_URL || 'amqp://tomato:tomato123@localhost:5672';

export const connectRabbitMQ = async (): Promise<void> => {
  try {
    connection = await amqp.connect(RABBITMQ_URL);
    channel = await connection.createChannel();

    // Define exchanges
    await channel.assertExchange('order_events', 'topic', { durable: true });
    await channel.assertExchange('notification_events', 'fanout', { durable: true });

    // Define queues
    await channel.assertQueue('order_placed', { durable: true });
    await channel.assertQueue('order_confirmed', { durable: true });
    await channel.assertQueue('order_ready', { durable: true });
    await channel.assertQueue('order_picked_up', { durable: true });
    await channel.assertQueue('order_delivered', { durable: true });
    await channel.assertQueue('rider_assignment', { durable: true });

    // Bind queues to exchanges
    await channel.bindQueue('order_placed', 'order_events', 'order.placed');
    await channel.bindQueue('order_confirmed', 'order_events', 'order.confirmed');
    await channel.bindQueue('order_ready', 'order_events', 'order.ready');
    await channel.bindQueue('order_picked_up', 'order_events', 'order.picked_up');
    await channel.bindQueue('order_delivered', 'order_events', 'order.delivered');

    console.log('✅ Connected to RabbitMQ');
  } catch (error) {
    console.error('❌ RabbitMQ connection failed:', error);
    setTimeout(connectRabbitMQ, 5000); // Retry after 5 seconds
  }
};

export const getChannel = (): Channel => {
  if (!channel) {
    throw new Error('RabbitMQ channel not initialized');
  }
  return channel;
};

export const publishMessage = async (
  exchange: string,
  routingKey: string,
  message: any
): Promise<void> => {
  try {
    const ch = getChannel();
    ch.publish(
      exchange,
      routingKey,
      Buffer.from(JSON.stringify(message)),
      { persistent: true }
    );
    console.log(`📤 Published message to ${exchange}/${routingKey}`);
  } catch (error) {
    console.error('Failed to publish message:', error);
    throw error;
  }
};
```

Create `services/order-service/src/server.ts`:

```typescript
import express from 'express';
import { Pool } from 'pg';
import { Server } from 'socket.io';
import http from 'http';
import { connectRabbitMQ, publishMessage } from './rabbitmq/connection';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
    credentials: true
  }
});

const PORT = process.env.PORT || 3003;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123'
});

app.use(express.json());

// Initialize RabbitMQ
connectRabbitMQ();

// Socket.io connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.on('join_order', (orderId: string) => {
    socket.join(`order:${orderId}`);
    console.log(`Socket ${socket.id} joined order:${orderId}`);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Create order
app.post('/orders', async (req, res) => {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');

    const {
      userId,
      restaurantId,
      deliveryAddressId,
      items,
      paymentMethod,
      specialInstructions
    } = req.body;

    // Calculate totals
    let subtotal = 0;
    for (const item of items) {
      subtotal += item.unitPrice * item.quantity;
    }

    const deliveryFee = 5.00; // Can be dynamic based on distance
    const tax = subtotal * 0.18; // 18% tax
    const total = subtotal + deliveryFee + tax;

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Insert order
    const orderResult = await client.query(
      `INSERT INTO orders (
        order_number, user_id, restaurant_id, delivery_address_id,
        status, subtotal, delivery_fee, tax, total, payment_method, special_instructions
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *`,
      [orderNumber, userId, restaurantId, deliveryAddressId, 'placed', 
       subtotal, deliveryFee, tax, total, paymentMethod, specialInstructions]
    );

    const order = orderResult.rows[0];

    // Insert order items
    for (const item of items) {
      await client.query(
        `INSERT INTO order_items (
          order_id, item_id, item_name, quantity, unit_price, total_price
        ) VALUES ($1, $2, $3, $4, $5, $6)`,
        [order.id, item.itemId, item.itemName, item.quantity, 
         item.unitPrice, item.unitPrice * item.quantity]
      );
    }

    // Insert status history
    await client.query(
      `INSERT INTO order_status_history (order_id, status, notes)
       VALUES ($1, $2, $3)`,
      [order.id, 'placed', 'Order placed by customer']
    );

    await client.query('COMMIT');

    // Publish to RabbitMQ
    await publishMessage('order_events', 'order.placed', {
      orderId: order.id,
      orderNumber: order.order_number,
      userId,
      restaurantId,
      total,
      timestamp: new Date().toISOString()
    });

    // Emit real-time update
    io.to(`order:${order.id}`).emit('order:updated', {
      orderId: order.id,
      status: 'placed'
    });

    res.status(201).json({
      message: 'Order placed successfully',
      order: {
        id: order.id,
        orderNumber: order.order_number,
        status: order.status,
        total: order.total
      }
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Order creation error:', error);
    res.status(500).json({ error: 'Failed to create order' });
  } finally {
    client.release();
  }
});

// Update order status
app.patch('/orders/:id/status', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    // Update order status
    const result = await client.query(
      `UPDATE orders SET status = $1, updated_at = CURRENT_TIMESTAMP
       WHERE id = $2 RETURNING *`,
      [status, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const order = result.rows[0];

    // Insert status history
    await client.query(
      `INSERT INTO order_status_history (order_id, status, notes)
       VALUES ($1, $2, $3)`,
      [id, status, notes]
    );

    // Publish to RabbitMQ
    await publishMessage('order_events', `order.${status}`, {
      orderId: order.id,
      orderNumber: order.order_number,
      status,
      timestamp: new Date().toISOString()
    });

    // Emit real-time update
    io.emit('order:updated', {
      orderId: order.id,
      status
    });

    res.json({ order });
  } catch (error) {
    console.error('Status update error:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  } finally {
    client.release();
  }
});

// Get order details
app.get('/orders/:id', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { id } = req.params;

    const orderResult = await client.query(
      'SELECT * FROM orders WHERE id = $1',
      [id]
    );

    if (orderResult.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const order = orderResult.rows[0];

    // Get order items
    const itemsResult = await client.query(
      'SELECT * FROM order_items WHERE order_id = $1',
      [id]
    );

    res.json({
      order: {
        ...order,
        items: itemsResult.rows
      }
    });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  } finally {
    client.release();
  }
});

// Get user orders
app.get('/orders/user/:userId', async (req, res) => {
  const client = await pool.connect();
  
  try {
    const { userId } = req.params;
    const { status, limit = 20, offset = 0 } = req.query;

    let query = 'SELECT * FROM orders WHERE user_id = $1';
    const params: any[] = [userId];

    if (status) {
      query += ' AND status = $2';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT $' + (params.length + 1) + ' OFFSET $' + (params.length + 2);
    params.push(limit, offset);

    const result = await client.query(query, params);

    res.json({ orders: result.rows });
  } catch (error) {
    console.error('Get user orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  } finally {
    client.release();
  }
});

server.listen(PORT, () => {
  console.log(`📦 Order Service running on port ${PORT}`);
});

export { io };
```

---

### Phase 3: Frontend Development (Week 5-6)

#### Step 3.1: Web Application Setup

Create `web-app/src/App.tsx`:

```typescript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import Home from './pages/home/Home';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import RestaurantDetail from './pages/restaurant/RestaurantDetail';
import Cart from './pages/cart/Cart';
import Checkout from './pages/checkout/Checkout';
import OrderTracking from './pages/orders/OrderTracking';
import UserDashboard from './pages/dashboard/user/UserDashboard';
import RestaurantDashboard from './pages/dashboard/restaurant/RestaurantDashboard';
import RiderDashboard from './pages/dashboard/rider/RiderDashboard';
import ProtectedRoute from './components/common/ProtectedRoute';
import Navbar from './components/common/Navbar';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            {/* Public routes */}
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/restaurant/:id" element={<RestaurantDetail />} />

            {/* Protected routes */}
            <Route
              path="/cart"
              element={
                <ProtectedRoute>
                  <Cart />
                </ProtectedRoute>
              }
            />
            <Route
              path="/checkout"
              element={
                <ProtectedRoute>
                  <Checkout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/orders/:orderId/track"
              element={
                <ProtectedRoute>
                  <OrderTracking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/user"
              element={
                <ProtectedRoute allowedRoles={['customer']}>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/restaurant"
              element={
                <ProtectedRoute allowedRoles={['restaurant_owner']}>
                  <RestaurantDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dashboard/rider"
              element={
                <ProtectedRoute allowedRoles={['rider']}>
                  <RiderDashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </Provider>
  );
};

export default App;
```

Create `web-app/src/pages/orders/OrderTracking.tsx` with real-time tracking:

```typescript
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { io, Socket } from 'socket.io-client';
import 'leaflet/dist/leaflet.css';

interface OrderLocation {
  latitude: number;
  longitude: number;
}

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  restaurantLocation: OrderLocation;
  deliveryLocation: OrderLocation;
  riderLocation?: OrderLocation;
}

const OrderTracking: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [riderLocation, setRiderLocation] = useState<OrderLocation | null>(null);
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    // Fetch order details
    const fetchOrder = async () => {
      try {
        const response = await fetch(`/api/v1/orders/${orderId}`);
        const data = await response.json();
        setOrder(data.order);
      } catch (error) {
        console.error('Failed to fetch order:', error);
      }
    };

    fetchOrder();

    // Connect to Socket.io
    const newSocket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:3003');
    setSocket(newSocket);

    // Join order room
    newSocket.emit('join_order', orderId);

    // Listen for order updates
    newSocket.on('order:updated', (data) => {
      console.log('Order updated:', data);
      setOrder((prev) => prev ? { ...prev, status: data.status } : null);
    });

    // Listen for rider location updates
    newSocket.on('tracking:update', (data) => {
      if (data.orderId === orderId) {
        setRiderLocation(data.location);
      }
    });

    return () => {
      newSocket.disconnect();
    };
  }, [orderId]);

  if (!order) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  const statusSteps = [
    { key: 'placed', label: 'Order Placed' },
    { key: 'confirmed', label: 'Confirmed' },
    { key: 'preparing', label: 'Preparing' },
    { key: 'ready', label: 'Ready for Pickup' },
    { key: 'picked_up', label: 'Picked Up' },
    { key: 'on_the_way', label: 'On the Way' },
    { key: 'delivered', label: 'Delivered' }
  ];

  const currentStepIndex = statusSteps.findIndex((step) => step.key === order.status);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Track Your Order</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-xl font-semibold">Order #{order.orderNumber}</h2>
            <p className="text-gray-600">Status: <span className="font-medium text-green-600">{order.status}</span></p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-between items-center mb-8">
          {statusSteps.map((step, index) => (
            <div key={step.key} className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  index <= currentStepIndex
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-300 text-gray-600'
                }`}
              >
                {index < currentStepIndex ? '✓' : index + 1}
              </div>
              <p className="text-xs mt-2 text-center">{step.label}</p>
              {index < statusSteps.length - 1 && (
                <div
                  className={`h-1 w-full mt-5 -ml-full ${
                    index < currentStepIndex ? 'bg-green-500' : 'bg-gray-300'
                  }`}
                  style={{ position: 'absolute', left: '50%', width: '100%', zIndex: -1 }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Live Tracking</h3>
        <MapContainer
          center={[order.restaurantLocation.latitude, order.restaurantLocation.longitude]}
          zoom={13}
          style={{ height: '500px', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Restaurant Marker */}
          <Marker position={[order.restaurantLocation.latitude, order.restaurantLocation.longitude]}>
            <Popup>Restaurant</Popup>
          </Marker>

          {/* Delivery Location Marker */}
          <Marker position={[order.deliveryLocation.latitude, order.deliveryLocation.longitude]}>
            <Popup>Delivery Location</Popup>
          </Marker>

          {/* Rider Marker */}
          {riderLocation && (
            <Marker position={[riderLocation.latitude, riderLocation.longitude]}>
              <Popup>Delivery Partner</Popup>
            </Marker>
          )}

          {/* Route Line */}
          {riderLocation && (
            <Polyline
              positions={[
                [riderLocation.latitude, riderLocation.longitude],
                [order.deliveryLocation.latitude, order.deliveryLocation.longitude]
              ]}
              color="blue"
            />
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default OrderTracking;
```

---

## 🔧 Additional Implementation Details

### Real-Time Rider Location Updates

Create `services/delivery-service/src/location-tracker.ts`:

```typescript
import { Server } from 'socket.io';
import { Pool } from 'pg';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

export const setupLocationTracking = (io: Server, pool: Pool) => {
  io.on('connection', (socket) => {
    console.log('Rider connected:', socket.id);

    // Rider updates location
    socket.on('rider:location_update', async (data: {
      riderId: string;
      orderId?: string;
      latitude: number;
      longitude: number;
    }) => {
      try {
        const { riderId, orderId, latitude, longitude } = data;

        // Update Redis cache (fast lookup)
        await redis.geoadd(
          'rider:locations',
          longitude,
          latitude,
          riderId
        );

        // Store in database for history
        await pool.query(
          `INSERT INTO rider_location_history (rider_id, delivery_id, latitude, longitude)
           VALUES ($1, $2, $3, $4)`,
          [riderId, orderId, latitude, longitude]
        );

        // Update rider's current location
        await pool.query(
          `UPDATE riders SET current_latitude = $1, current_longitude = $2, updated_at = CURRENT_TIMESTAMP
           WHERE id = $3`,
          [latitude, longitude, riderId]
        );

        // If rider is on delivery, broadcast to order tracking room
        if (orderId) {
          io.to(`order:${orderId}`).emit('tracking:update', {
            orderId,
            location: { latitude, longitude },
            timestamp: new Date().toISOString()
          });
        }
      } catch (error) {
        console.error('Location update error:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log('Rider disconnected:', socket.id);
    });
  });
};
```

### Rider Assignment Algorithm

Create `services/delivery-service/src/algorithms/rider-assignment.ts`:

```typescript
import { Pool } from 'pg';
import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

interface Rider {
  id: string;
  rating: number;
  acceptanceRate: number;
  currentOrderCount: number;
  distance: number;
}

export const findBestRider = async (
  pool: Pool,
  restaurantLat: number,
  restaurantLng: number,
  maxRadius: number = 5000 // 5km
): Promise<string | null> => {
  try {
    // Find available riders within radius using Redis geospatial
    const nearbyRiders = await redis.georadius(
      'rider:locations',
      restaurantLng,
      restaurantLat,
      maxRadius,
      'm',
      'WITHDIST'
    );

    if (nearbyRiders.length === 0) {
      console.log('No riders available within radius');
      return null;
    }

    // Get rider details from database
    const riderIds = nearbyRiders.map((r) => r[0]);
    const result = await pool.query(
      `SELECT id, rating, acceptance_rate, current_order_count, max_orders
       FROM riders
       WHERE id = ANY($1)
         AND is_online = true
         AND is_available = true
         AND is_verified = true
         AND current_order_count < max_orders`,
      [riderIds]
    );

    if (result.rows.length === 0) {
      return null;
    }

    // Calculate scores for each rider
    const ridersWithScores = result.rows.map((rider) => {
      const riderDistance = parseFloat(
        nearbyRiders.find((r) => r[0] === rider.id)?.[1] || '0'
      );

      // Scoring algorithm
      const proximityScore = Math.max(0, 1 - riderDistance / maxRadius); // 0-1
      const ratingScore = rider.rating / 5; // 0-1
      const acceptanceScore = rider.acceptance_rate / 100; // 0-1
      const capacityScore = (rider.max_orders - rider.current_order_count) / rider.max_orders; // 0-1

      const totalScore =
        proximityScore * 0.4 +
        ratingScore * 0.3 +
        acceptanceScore * 0.2 +
        capacityScore * 0.1;

      return {
        ...rider,
        distance: riderDistance,
        score: totalScore
      };
    });

    // Sort by score and return best rider
    ridersWithScores.sort((a, b) => b.score - a.score);
    
    console.log('Best rider:', ridersWithScores[0]);
    return ridersWithScores[0].id;
  } catch (error) {
    console.error('Rider assignment error:', error);
    return null;
  }
};
```

---

## 📚 Environment Variables

Create `.env.example`:

```env
# API Gateway
PORT=3000
ALLOWED_ORIGINS=http://localhost:5173,http://localhost:3001
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tomato
DB_USER=tomato
DB_PASSWORD=tomato123

# Redis
REDIS_URL=redis://localhost:6379

# RabbitMQ
RABBITMQ_URL=amqp://tomato:tomato123@localhost:5672

# MongoDB
MONGODB_URL=mongodb://tomato:tomato123@localhost:27017/tomato

# Elasticsearch
ELASTICSEARCH_URL=http://localhost:9200

# Service URLs (for API Gateway)
USER_SERVICE_URL=http://localhost:3001
RESTAURANT_SERVICE_URL=http://localhost:3002
ORDER_SERVICE_URL=http://localhost:3003
DELIVERY_SERVICE_URL=http://localhost:3004
PAYMENT_SERVICE_URL=http://localhost:3005
NOTIFICATION_SERVICE_URL=http://localhost:3006
SEARCH_SERVICE_URL=http://localhost:3007
ANALYTICS_SERVICE_URL=http://localhost:3008

# Third-party Services
STRIPE_SECRET_KEY=sk_test_your_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# SendGrid
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=noreply@tomato.com

# Twilio
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=+1234567890

# AWS S3
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_S3_BUCKET=tomato-uploads
AWS_REGION=us-east-1

# Firebase
FIREBASE_PROJECT_ID=your_firebase_project_id
FIREBASE_PRIVATE_KEY=your_firebase_private_key
FIREBASE_CLIENT_EMAIL=your_firebase_client_email
```

---

## 🚀 Deployment

### Docker Deployment

```bash
# Build all services
docker-compose -f infrastructure/docker/docker-compose.yml build

# Start all services
docker-compose -f infrastructure/docker/docker-compose.yml up -d

# View logs
docker-compose -f infrastructure/docker/docker-compose.yml logs -f

# Stop all services
docker-compose -f infrastructure/docker/docker-compose.yml down
```

### Production Deployment Checklist

- [ ] Set up production databases with proper security
- [ ] Configure SSL certificates
- [ ] Set up CDN for static assets
- [ ] Configure auto-scaling for services
- [ ] Set up monitoring and logging (Prometheus, Grafana, ELK)
- [ ] Configure backup strategies
- [ ] Set up CI/CD pipelines
- [ ] Configure rate limiting and DDoS protection
- [ ] Set up error tracking (Sentry)
- [ ] Configure database connection pooling
- [ ] Set up health checks and readiness probes
- [ ] Configure secrets management (AWS Secrets Manager, HashiCorp Vault)

---

## 📝 Testing

### Unit Testing

```bash
# Install testing dependencies
npm install -D jest @types/jest ts-jest supertest @types/supertest

# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

### Integration Testing

```bash
# Run integration tests
npm run test:integration
```

### Load Testing

```bash
# Install k6
npm install -g k6

# Run load test
k6 run tests/load/order-flow.js
```

---

## 📖 API Documentation

Generate API documentation using Swagger:

```bash
# Install swagger dependencies
npm install swagger-jsdoc swagger-ui-express

# Access documentation at
http://localhost:3000/api-docs
```

---

## 🎯 Key Features Implemented

✅ **User Management**: Registration, login, profile, addresses
✅ **Restaurant Management**: Listings, menus, categories, reviews
✅ **Order Management**: Cart, checkout, order tracking, history
✅ **Delivery Management**: Rider assignment, route optimization, live tracking
✅ **Payment Processing**: Multiple payment methods, wallet, refunds
✅ **Real-Time Updates**: Socket.io for live order tracking
✅ **Message Queue**: RabbitMQ for event-driven architecture
✅ **Search**: Elasticsearch for fast restaurant search
✅ **Notifications**: Email, SMS, push notifications
✅ **Analytics**: Business metrics and reporting
✅ **Microservices**: Scalable, independent services
✅ **API Gateway**: Centralized routing and authentication

---

## 🔄 Next Steps

1. Implement advanced search filters and sorting
2. Add coupon and promotional system
3. Implement subscription plans (Tomato Pro)
4. Add restaurant advertising features
5. Implement recommendation engine with ML
6. Add multi-language support
7. Implement chat support (customer-restaurant-rider)
8. Add referral program
9. Implement surge pricing during peak hours
10. Add advanced analytics dashboard

---

## 📞 Support

For issues and questions, create an issue in the repository or contact support@tomato.com

---

**Happy Coding! 🍅**
