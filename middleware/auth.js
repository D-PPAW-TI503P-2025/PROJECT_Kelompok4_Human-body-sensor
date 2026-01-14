// src/middleware/auth.js
let isLoggedIn = false; // ⚠️ Catatan penting di akhir!

const requireLogin = (req, res, next) => {
  if (isLoggedIn) {
    next();
  } else {
    if (req.path.startsWith('/api') && req.path !== '/api/orang-masuk') {
      return res.status(401).json({ error: "Harus login" });
    } else if (!req.path.startsWith('/api')) {
      return res.redirect('/');
    }
    next(); // Izinkan /api/orang-masuk
  }
};

// Export fungsi dan state (untuk sementara)
module.exports = { requireLogin, getIsLoggedIn: () => isLoggedIn, setIsLoggedIn: (val) => isLoggedIn = val };