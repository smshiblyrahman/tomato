# Tomato – Food Delivery Platform

A full-stack food delivery platform (Zomato-style) with microservices, real-time order tracking, and a React web app.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Redux Toolkit, Tailwind CSS, React Router, React Leaflet, Socket.io-client
- **Backend**: Node.js, Express, TypeScript
- **Databases**: PostgreSQL (primary), Redis, RabbitMQ, MongoDB, Elasticsearch (via Docker)
- **Real-time**: Socket.io (order updates, rider location)

## Project Structure

```
tomato/
├── services/
│   ├── api-gateway/       # Port 3000 – routing, auth, rate limiting
│   ├── user-service/     # Port 3001 – auth, users, addresses
│   ├── restaurant-service/ # Port 3002 – restaurants, menus
│   ├── order-service/    # Port 3003 – orders, RabbitMQ, Socket.io
│   ├── delivery-service/ # Port 3004 – riders, tracking
│   ├── payment-service/  # Port 3005 – transactions
│   ├── notification-service/ # Port 3006
│   ├── search-service/   # Port 3007 – restaurant search
│   └── analytics-service/ # Port 3008
├── web-app/              # Vite + React app (port 5173)
├── shared/               # Shared types
└── infrastructure/
    ├── docker/           # docker-compose.yml
    └── init-scripts/      # PostgreSQL schema
```

## Quick Start

### 1. Start infrastructure (PostgreSQL, Redis, RabbitMQ, etc.)

```bash
cd infrastructure/docker
docker-compose up -d
```

Wait for Postgres to be ready (e.g. 10–15 seconds), then the init script will create tables.

### 2. Install dependencies and run services

From the repo root:

```bash
npm install
```

Run the API gateway, user service, restaurant service, order service, and web app:

```bash
npm run dev:gateway &
npm run dev:user &
npm run dev:restaurant &
npm run dev:order &
npm run dev:web
```

Or run several in one go (adjust as needed):

```bash
npm run dev:gateway
# In other terminals:
npm run dev:user
npm run dev:restaurant
npm run dev:order
npm run dev:web
```

### 3. Open the app

- Web app: http://localhost:5173
- API Gateway: http://localhost:3000/health

### 4. Create a user and a restaurant (optional)

- **Register**: Open http://localhost:5173/register and create an account (e.g. Customer).
- **Restaurant (via API)**  
  Create a user with role `restaurant_owner`, then call:

  ```bash
  curl -X POST http://localhost:3000/api/v1/restaurants \
    -H "Content-Type: application/json" \
    -H "Authorization: Bearer YOUR_JWT" \
    -d '{
      "ownerId": "USER_UUID",
      "name": "My Restaurant",
      "phone": "+1234567890",
      "email": "restaurant@example.com",
      "addressLine1": "123 Main St",
      "city": "New York",
      "state": "NY",
      "postalCode": "10001",
      "latitude": 40.7128,
      "longitude": -74.006,
      "cuisines": ["italian", "pizza"],
      "priceRange": "$$",
      "deliveryTimeMin": 30,
      "deliveryTimeMax": 45
    }'
  ```

  Then add categories and menu items via the corresponding endpoints (see API section below).

## Environment

Copy `.env.example` to `.env` in the repo root (or in each service) and set:

- `JWT_SECRET` – secret for JWT signing
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` – Postgres (defaults work with Docker)
- `REDIS_URL`, `RABBITMQ_URL` – for gateway and order service (defaults work with Docker)

## API (via Gateway)

Base URL: `http://localhost:3000/api/v1`

- **Auth**: `POST /auth/register`, `POST /auth/login`
- **Users**: `GET /users/:id`, `POST /users/:id/addresses`, `GET /users/:id/addresses` (Bearer token)
- **Restaurants**: `GET /restaurants`, `GET /restaurants/:id`, `POST /restaurants` (create; token)
- **Search**: `GET /restaurants/search?q=...&cuisine=...`
- **Orders**: `POST /orders`, `GET /orders/:id`, `GET /orders/user/:userId`, `PATCH /orders/:id/status` (token)

## Features

- User registration and login (JWT)
- Restaurant listing and detail with menu
- Cart and checkout (single restaurant per order)
- Order placement and status updates
- Real-time order tracking (Socket.io) and optional map (Leaflet)
- Role-based dashboards (customer, restaurant owner, rider)
- Microservices: API Gateway, User, Restaurant, Order, Delivery, Payment, Notification, Search, Analytics

## License

MIT
