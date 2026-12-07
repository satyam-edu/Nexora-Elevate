// Creates the database + tables and seeds products. Run once: npm run db:setup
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
  const [[{ n }]] = await conn.query('SELECT COUNT(*) AS n FROM products');
  if (n === 0) {
    await conn.query(
      'INSERT INTO products (name, category, price, description, specs, badge, image) VALUES ?',
      [seed.map((p) => [p.name, p.category, p.price, p.description, p.specs, p.badge, p.image])]
    );
    console.log(`Seeded ${seed.length} products.`);
  } else console.log(`Products already present (${n}), skipped seeding.`);
  await conn.end();
  console.log('Database ready.');
})().catch((e) => { console.error('Setup failed:', e.message); process.exit(1); });
