const mysql = require('mysql2/promise');
const seed = require('./products');

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'gearloft',
};
// MySQL 8+/9 default auth needs the server's RSA key; safe to fetch over loopback only. Remote DBs should use TLS.
config.allowPublicKeyRetrieval = ['localhost', '127.0.0.1', '::1'].includes(config.host);
// hosted databases are reached over the internet: encrypt and verify the server certificate
if (process.env.DB_SSL === 'true') config.ssl = { minVersion: 'TLSv1.2', rejectUnauthorized: true };

const pool = mysql.createPool({ ...config, connectionLimit: 5, connectTimeout: 3000 });

// ponytail: in-memory fallback so the site still runs without MySQL; the real store is MySQL.
const memory = { messages: [] };
let warned = false;
const fallback = (err) => {
  if (!warned) { console.warn(`[db] MySQL unavailable (${err.code || err.message}), using in-memory data`); warned = true; }
};

async function getProducts() {
  try {
    const [rows] = await pool.query('SELECT id, name, category, price, description, specs, badge, image FROM products ORDER BY id');
    return rows.map((r) => ({ ...r, price: Number(r.price) }));
  } catch (err) {
    fallback(err);
    return seed.map((p, i) => ({ id: i + 1, ...p }));
  }
}

async function saveMessage({ name, email, message }) {
  try {
    await pool.query('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)', [name, email, message]);
  } catch (err) {
    fallback(err);
    memory.messages.push({ name, email, message, at: new Date() });
  }
}

module.exports = { config, getProducts, saveMessage };
