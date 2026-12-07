// Creates the database and tables and adds missing catalog products: npm run db:setup
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { config } = require('./db');
const seed = require('./products');

(async () => {
  const { database, ...server } = config; // connect without a database: schema.sql creates it
  const conn = await mysql.createConnection({ ...server, multipleStatements: true });
  await conn.query(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));
  await conn.query(`USE \`${config.database}\``);
  const [rows] = await conn.query('SELECT image FROM products');
  const existingImages = new Set(rows.map((p) => p.image));
  const missing = seed.filter((p) => !existingImages.has(p.image));
  if (missing.length) {
    await conn.query(
      'INSERT INTO products (name, category, price, description, specs, badge, image) VALUES ?',
      [missing.map((p) => [p.name, p.category, p.price, p.description, p.specs, p.badge, p.image])]
    );
    console.log(`Added ${missing.length} catalog products.`);
  } else console.log('All catalog products are already present.');
  await conn.end();
  console.log('Database ready.');
})().catch((e) => { console.error('Setup failed:', e.message); process.exit(1); });
