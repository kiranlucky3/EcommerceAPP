// Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const PORT = process.env.PORT || 3000;

// Define allowed frontend origins (replace these with your actual frontend URLs)
const allowedOrigins = [
  'http://my-angular-admin-frontend.s3-website.ap-south-1.amazonaws.com/',    // e.g., http://my-angular-admin-frontend.s3-website.region.amazonaws.com
  'http://my-react-customer-frontend.s3-website.ap-south-1.amazonaws.com/'   // e.g., http://my-react-customer-frontend.s3-website.region.amazonaws.com
];

const corsOptions = {
  origin: function(origin, callback) {
    // Allow requests with no origin (like curl, postman)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true
};

// Use configured CORS middleware
app.use(cors(corsOptions));
app.use(express.json());

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: 'neerajdb',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Root route
app.get('/', (req, res) => {
  res.send('Product Management Backend API');
});

// Add new product
app.post('/products', (req, res) => {
  const { name, description, price, group, recommended_flag } = req.body;

  if (!name || !price || !group) {
    return res.status(400).json({ message: 'Name, price, and group are required.' });
  }

  const query = `INSERT INTO products (name, description, price, \`group\`, recommended_flag) VALUES (?, ?, ?, ?, ?)`;

  pool.query(query, [name, description, price, group, recommended_flag || false], (err, results) => {
    if (err) {
      console.error('Error inserting product:', err);
      return res.status(500).json({ message: 'Failed to add product.' });
    }
    res.status(201).json({ message: 'Product added.', productId: results.insertId });
  });
});

// Get products by group
app.get('/products', (req, res) => {
  const group = req.query.group;

  if (!group) {
    return res.status(400).json({ message: 'Group query parameter is required.' });
  }

  const query = 'SELECT * FROM products WHERE `group` = ?';

  pool.query(query, [group], (err, results) => {
    if (err) {
      console.error('Error fetching products:', err);
      return res.status(500).json({ message: 'Failed to fetch products.' });
    }

    // Randomly mark some as recommended if not already set
    const updatedResults = results.map(product => {
      if (product.recommended_flag === null || product.recommended_flag === undefined) {
        product.recommended_flag = Math.random() < 0.3; // 30% chance
      }
      return product;
    });

    res.json(updatedResults);
  });
});

// GET /products/all to fetch all products grouped by group
app.get('/products/all', (req, res) => {
  const query = 'SELECT * FROM products ORDER BY `group`';

  pool.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching all products:', err);
      return res.status(500).json({ message: 'Failed to fetch products.' });
    }

    // Group products by their group value
    const grouped = results.reduce((acc, product) => {
      if (!acc[product.group]) acc[product.group] = [];
      acc[product.group].push(product);
      return acc;
    }, {});

    res.json(grouped);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
