const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  port: 3306
});

db.connect((err) => {
  if (err) {
    console.error('Connection failed:', err);
    process.exit(1);
  }
  console.log('Connected to MySQL server');

  // Create database if not exists
  db.query('CREATE DATABASE IF NOT EXISTS neerajdb', (err) => {
    if (err) throw err;
    console.log('Database created or already exists');

    // Use the database and create products table
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS neerajdb.products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255),
        description TEXT,
        price DECIMAL(10, 2),
        \`group\` VARCHAR(50),
        recommended_flag BOOLEAN DEFAULT FALSE
      )
    `;

    db.query(createTableQuery, (err) => {
      if (err) throw err;
      console.log('Products table created or already exists');
      db.end();  // Close this connection here since it is a one-time setup
    });
  });
});
