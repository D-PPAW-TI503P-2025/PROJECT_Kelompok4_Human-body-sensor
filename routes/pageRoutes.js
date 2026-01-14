// routes/pageRoutes.js
const express = require('express');
const path = require('path');
const router = express.Router();
const { getIsLoggedIn } = require('../middleware/auth');

router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

router.get('/dashboard', (req, res) => {
  if (!getIsLoggedIn()) return res.redirect('/');
  res.sendFile(path.join(__dirname, '..', 'public', 'dashboard.html'));
});

// Blokir akses langsung ke dashboard.html
router.get('/dashboard.html', (req, res) => {
  res.redirect('/dashboard');
});

module.exports = router;