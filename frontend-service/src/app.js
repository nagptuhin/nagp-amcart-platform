const express = require('express');
const path = require('path');
const healthRoute = require('./routes/health.route');

const app = express();

// Basic security & hygiene
app.disable('x-powered-by');

// Serve static content
app.use(express.static(path.join(__dirname, '../public')));

// Health endpoint
app.use('/health', healthRoute);

// Root route (fallback)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

module.exports = app;
