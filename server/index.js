require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api', require('./routes'));
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// listen when run with `node`; on Vercel the app is only exported
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Gearloft running on http://localhost:${port}`));
}

module.exports = app;
