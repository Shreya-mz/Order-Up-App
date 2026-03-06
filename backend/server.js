require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// 1. Middlewares (Ab ye sahi sequence mein hain ✅)
app.use(cors()); 
app.use(express.json()); 
app.use(bodyParser.json());

// 2. PostgreSQL Connection Setup
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

// Test Database Connection
pool.connect((err) => {
  if (err) {
    console.error('DB Connection Error ❌', err.stack);
  } else {
    console.log('Database Connected Successfully ✅');
  }
});

// --- API ROUTES ---

// A. Home Route
app.get('/', (req, res) => {
  res.send("OrderUp API is Live!");
});

// B. CREATE: Naya Order Place Karna
app.post('/api/orders', async (req, res) => {
  const { student_id, court_number, items, total_price, order_type } = req.body;
  
  try {
    const result = await pool.query(
      "INSERT INTO orders (student_id, court_number, items, total_price, order_type) VALUES ($1, $2, $3, $4, $5) RETURNING *",
      [student_id, court_number, JSON.stringify(items), total_price, order_type]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Order Error:", err.message);
    res.status(500).json({ error: "Order save nahi ho paya" });
  }
});

// C. READ: Order Status Check Karna
app.get('/api/orders/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM orders WHERE id = $1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Order nahi mila" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// D. UPDATE: Status Badalna (Ready/Pending)
app.put('/api/orders/:id/status', async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const result = await pool.query(
      "UPDATE orders SET status = $1 WHERE id = $2 RETURNING *",
      [status, id]
    );
    res.json({ message: "Status Updated!", order: result.rows[0] });
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});

// 3. Start Server
app.listen(PORT, () => {
  console.log(`🚀 OrderUp Server running on http://localhost:${PORT}`);
});