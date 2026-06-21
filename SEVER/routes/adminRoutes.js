const express = require('express');
const router = express.Router();
const {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
  getAllUsers,
  promoteUser,
  deleteUser
} = require('../controllers/adminController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Public admin authentication routes
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);

// Protected admin routes
router.get('/dashboard', protect, isAdmin, getDashboardStats);
router.get('/users', protect, isAdmin, getAllUsers);
router.put('/users/:id/promote', protect, isAdmin, promoteUser);
router.delete('/users/:id', protect, isAdmin, deleteUser);

module.exports = router;
