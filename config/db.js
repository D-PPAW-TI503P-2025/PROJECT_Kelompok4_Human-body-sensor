// src/config/db.js
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'AndesTapes11',
  database: 'sensor_ruangan',
  port: 3309
});

db.connect(err => {
  if (err) {
    console.error('❌ Gagal koneksi ke MySQL:', err);
    process.exit(1);
  }
  console.log('✅ Terhubung ke database MySQL');
});

module.exports = db;