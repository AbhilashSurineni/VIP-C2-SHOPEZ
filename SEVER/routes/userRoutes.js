const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/users/register - Register a new user
router.post('/register', registerUser);

// POST /api/users/login - Log in with credentials
router.post('/login', loginUser);

// POST /api/users/logout - Log out user (client handles token deletion, api returns success)
router.post('/logout', (req, res) => {
  res.status(200).json({ message: 'Logged out successfully.' });
});

// Protected routes
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;
