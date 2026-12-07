const router = require('express').Router();
const { getProducts, saveMessage } = require('./db');

const CATEGORIES = ['gaming', 'audio', 'peripherals', 'smart'];

router.get('/products', async (req, res) => {
  const { category } = req.query;
  if (category && !CATEGORIES.includes(category)) return res.status(400).json({ error: 'Unknown category' });
  const products = await getProducts();
  res.json(category ? products.filter((p) => p.category === category) : products);
});

router.post('/contact', async (req, res) => {
  const clean = (v) => (typeof v === 'string' ? v.trim() : '');
  const body = req.body || {}; // undefined when the request isn't JSON
  const name = clean(body.name), email = clean(body.email), message = clean(body.message);

  if (name.length < 2 || name.length > 100) return res.status(400).json({ error: 'Please enter your name.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 150) return res.status(400).json({ error: 'Please enter a valid email.' });
  if (message.length < 10 || message.length > 2000) return res.status(400).json({ error: 'Message must be 10–2000 characters.' });

  await saveMessage({ name, email, message });
  res.status(201).json({ ok: true });
});

module.exports = router;
