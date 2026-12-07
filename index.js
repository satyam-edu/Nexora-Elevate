// Vercel looks for the Express app in the project root; the app itself lives in server/.
require('express');
module.exports = require('./server/index.js');
