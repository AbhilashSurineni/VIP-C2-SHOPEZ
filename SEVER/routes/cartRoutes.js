const express = require('express');
const router = express.Router();
const { getCart, addToCart, removeFromCart, clearCart } = require('../controllers/cartController');

// GET /api/cart - Get active user cart
router.get('/', getCart);

// POST /api/cart - Add item or update quantities
router.post('/', addToCart);

// DELETE /api/cart - Remove specific item from cart
router.delete('/', removeFromCart);

// DELETE /api/cart/clear - Clear user's entire cart
router.delete('/clear', clearCart);

module.exports = router;
