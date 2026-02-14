import express from 'express';
import { Pool } from 'pg';

const app = express();
const PORT = process.env.PORT || 3002;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  database: process.env.DB_NAME || 'tomato',
  user: process.env.DB_USER || 'tomato',
  password: process.env.DB_PASSWORD || 'tomato123',
});

app.use(express.json());

// List restaurants (with optional filters)
app.get('/restaurants', async (_req, res) => {
  const client = await pool.connect();
  try {
    const result = await client.query(
      `SELECT id, owner_id, name, description, phone, email, address_line1, city,
              cuisines, price_range, average_rating, total_reviews, delivery_time_min,
              delivery_time_max, minimum_order_amount, delivery_fee, is_active,
              is_accepting_orders, logo, banner_image, featured, created_at
       FROM restaurants
       WHERE is_active = true
       ORDER BY featured DESC, average_rating DESC`
    );
    res.json({ restaurants: result.rows });
  } catch (err) {
    console.error('List restaurants error:', err);
    res.status(500).json({ error: 'Failed to fetch restaurants' });
  } finally {
    client.release();
  }
});

// Get restaurant by ID
app.get('/restaurants/:id', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const rest = await client.query(
      'SELECT * FROM restaurants WHERE id = $1 AND is_active = true',
      [id]
    );
    if (rest.rows.length === 0) {
      res.status(404).json({ error: 'Restaurant not found' });
      return;
    }

    const categories = await client.query(
      'SELECT * FROM categories WHERE restaurant_id = $1 AND is_active = true ORDER BY display_order',
      [id]
    );

    const items = await client.query(
      'SELECT * FROM menu_items WHERE restaurant_id = $1 AND is_available = true ORDER BY display_order',
      [id]
    );

    res.json({
      restaurant: rest.rows[0],
      categories: categories.rows,
      menuItems: items.rows,
    });
  } catch (err) {
    console.error('Get restaurant error:', err);
    res.status(500).json({ error: 'Failed to fetch restaurant' });
  } finally {
    client.release();
  }
});

// Create restaurant (for owners)
app.post('/restaurants', async (req, res) => {
  const client = await pool.connect();
  try {
    const {
      ownerId, name, description, phone, email, addressLine1, addressLine2,
      city, state, postalCode, latitude, longitude, cuisines, priceRange,
      deliveryTimeMin, deliveryTimeMax, minimumOrderAmount, deliveryFee,
    } = req.body;

    const result = await client.query(
      `INSERT INTO restaurants (
        owner_id, name, description, phone, email, address_line1, address_line2,
        city, state, postal_code, latitude, longitude, cuisines, price_range,
        delivery_time_min, delivery_time_max, minimum_order_amount, delivery_fee
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)
      RETURNING *`,
      [
        ownerId, name, description || null, phone, email, addressLine1, addressLine2 || null,
        city, state || '', postalCode || '', latitude, longitude,
        JSON.stringify(cuisines || []), priceRange || '$$',
        deliveryTimeMin ?? 30, deliveryTimeMax ?? 45, minimumOrderAmount ?? 0, deliveryFee ?? 0,
      ]
    );
    res.status(201).json({ restaurant: result.rows[0] });
  } catch (err) {
    console.error('Create restaurant error:', err);
    res.status(500).json({ error: 'Failed to create restaurant' });
  } finally {
    client.release();
  }
});

// Create category
app.post('/restaurants/:id/categories', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { name, description, displayOrder } = req.body;
    const result = await client.query(
      `INSERT INTO categories (restaurant_id, name, description, display_order)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [id, name, description || null, displayOrder ?? 0]
    );
    res.status(201).json({ category: result.rows[0] });
  } catch (err) {
    console.error('Create category error:', err);
    res.status(500).json({ error: 'Failed to create category' });
  } finally {
    client.release();
  }
});

// Create menu item
app.post('/restaurants/:id/menu-items', async (req, res) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const { categoryId, name, description, price, image, isVegetarian, isVegan, isGlutenFree, isPopular, displayOrder } = req.body;
    const result = await client.query(
      `INSERT INTO menu_items (restaurant_id, category_id, name, description, price, image, is_vegetarian, is_vegan, is_gluten_free, is_popular, display_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) RETURNING *`,
      [id, categoryId || null, name, description || null, price, image || null, !!isVegetarian, !!isVegan, !!isGlutenFree, !!isPopular, displayOrder ?? 0]
    );
    res.status(201).json({ menuItem: result.rows[0] });
  } catch (err) {
    console.error('Create menu item error:', err);
    res.status(500).json({ error: 'Failed to create menu item' });
  } finally {
    client.release();
  }
});

app.listen(PORT, () => {
  console.log(`🍽️ Restaurant Service running on port ${PORT}`);
});
