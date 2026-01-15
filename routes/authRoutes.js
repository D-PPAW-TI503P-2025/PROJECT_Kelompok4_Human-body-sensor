// src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { setIsLoggedIn } = require('../middleware/auth');

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const query = 'SELECT * FROM users WHERE username = ? AND password = ?';
  db.query(query, [username, password], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Error server" });
    }
    if (results.length > 0) {
      setIsLoggedIn(true);
      return res.json({ success: true });
    } else {
      return res.status(401).json({ success: false, message: "Username atau password salah" });
    }
  });
});

router.get('/logout', (req, res) => {
  setIsLoggedIn(false);
  res.redirect('/');
});

module.exports = router;