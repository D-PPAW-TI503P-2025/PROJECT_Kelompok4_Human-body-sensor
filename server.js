// src/server.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Import routes
const authRoutes = require('./routes/authRoutes');
const sensorRoutes = require('./routes/sensorRoutes');
const pageRoutes = require('./routes/pageRoutes');
const { requireLogin } = require('./middleware/auth');

// Proteksi route tertentu
app.use(['/dashboard', '/api/data', '/api/sensor-status'], requireLogin);

// Daftarkan route
app.use('/api', authRoutes);         // → /api/login, /api/logout
app.use('/api', sensorRoutes);       // → /api/orang-masuk, /api/data, dll
app.use('/', pageRoutes);            // → /, /dashboard

// Jalankan server
app.listen(port, () => {
  console.log(`✅ Server jalan di http://localhost:${port}`);
  console.log(`🔐 Login: http://localhost:${port}`);
});