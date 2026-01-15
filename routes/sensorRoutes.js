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

// Ambil data
router.get('/data', (req, res) => {
  db.query('SELECT jumlah_total FROM riwayat_deteksi ORDER BY id DESC LIMIT 1', (err, results) => {
    if (err) {
      console.error("Error ambil total:", err);
      return res.status(500).json({ total: 0, riwayat: [] });
    }

    const total = results.length > 0 ? results[0].jumlah_total : 0;

    db.query(
      'SELECT id, waktu, jumlah_total AS jumlah FROM riwayat_deteksi ORDER BY id DESC LIMIT 10',
      (err, riwayatResults) => {
        if (err) {
          console.error("Error ambil riwayat:", err);
          return res.status(500).json({ total, riwayat: [] });
        }

        const riwayat = riwayatResults.map(row => ({
          id: row.id,
          waktu: new Date(row.waktu).toLocaleString('id-ID'),
          jumlah: row.jumlah
        }));

        res.json({ total, riwayat: riwayat.reverse() });
      }
    );
  });
});

// Status sensor
router.get('/sensor-status', (req, res) => {
  db.query('SELECT waktu FROM riwayat_deteksi ORDER BY id DESC LIMIT 1', (err, results) => {
    if (err) return res.status(500).json({ error: "Gagal ambil status" });

    let status = 'nonaktif';
    let lastActive = null;

    if (results.length > 0) {
      const lastTime = new Date(results[0].waktu).getTime();
      const now = Date.now();
      if (now - lastTime < 10000) {
        status = 'aktif';
      }
      lastActive = new Date(results[0].waktu).toLocaleString('id-ID');
    }

    res.json({ status, lastActive });
  });
});

module.exports = router;