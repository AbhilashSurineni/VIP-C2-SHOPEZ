/**
 * Authentication & Authorization Middleware
 *
 * protect    → verifies JWT and attaches req.user
 * isAdmin    → ensures the authenticated user has admin role
 */
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

/**
 * Protect routes – requires a valid Bearer token in the Authorization header.
 */
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      message: 'Access denied. No authentication token provided.'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach user (minus password) to request
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      return res.status(401).json({ message: 'User not found. Token is invalid.' });
    }
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token is invalid or expired. Please log in again.'
    });
  }
};

/**
 * Admin guard – must be used after `protect`.
 * Checks req.user.role === 'admin' OR req.user.isAdmin === true.
 */
const isAdmin = (req, res, next) => {
  if (req.user && (req.user.isAdmin || req.user.role === 'admin')) {
    return next();
  }
  res.status(403).json({
    message: 'Forbidden. Admin access required.'
  });
};

module.exports = { protect, isAdmin };
