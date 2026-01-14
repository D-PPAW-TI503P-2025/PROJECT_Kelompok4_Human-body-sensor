// src/routes/sensorRoutes.js
const express = require('express');
const router = express.Router();
const db = require('../config/db');

// API: Terima data dari ESP32
router.post('/orang-masuk', (req, res) => {
  db.query('SELECT jumlah_total FROM riwayat_deteksi ORDER BY id DESC LIMIT 1', (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ success: false });
    }

    const jumlahTerakhir = results.length > 0 ? results[0].jumlah_total : 0;
    const jumlahBaru = jumlahTerakhir + 1;

    db.query(
      'INSERT INTO riwayat_deteksi (jumlah_total) VALUES (?)',
      [jumlahBaru],
      (err) => {
        if (err) {
          console.error(err);
          return res.status(500).json({ success: false });
        }
        console.log(`[SENSOR] Orang terdeteksi! Total: ${jumlahBaru}`);
        res.json({ success: true, total: jumlahBaru });
      }
    );
  });
});

