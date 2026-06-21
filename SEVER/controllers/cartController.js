const mongoose = require('mongoose');
const Cart = require('../models/cartModel');
const Product = require('../models/productModel');

// Helper to format the flat Cart database documents into the { product, quantity, size } structure
const getFormattedCart = async (userId) => {
  const items = await Cart.find({ userId });
  return items.map(item => ({
    _id: item._id.toString(),
    productId: item.productId || item._id.toString(),
    product: {
      id: item.productId || item._id.toString(),
      _id: item.productId || item._id.toString(),
      name: item.title,
      title: item.title,
      description: item.description,
      image: item.mainImg,
      mainImg: item.mainImg,
      price: item.price,
      discount: item.discount
    },
    quantity: item.quantity,
    size: item.size
  }));
};

// GET /api/cart?userId=...
const getCart = async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ message: "User ID is required." });
    }

    const cartDetails = await getFormattedCart(userId);
    res.status(200).json(cartDetails);
  } catch (error) {
    res.status(500).json({ message: "Error fetching cart", error: error.message });
  }
};

// POST /api/cart
// Adds an item or updates quantity. Body: { userId, productId, quantity, size }
const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity, size } = req.body;
    if (!userId || !productId) {
      return res.status(400).json({ message: "User ID and Product ID are required." });
    }

    const qty = parseInt(quantity) || 1;
    const itemSize = size || 'M';

    // Resolve product from its ID
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found." });
    }

    // Check if the item with same product ID and size already exists in the flat cart
    let cartItem = await Cart.findOne({ userId, productId, size: itemSize });
    if (cartItem) {
      cartItem.quantity += qty;
      if (cartItem.quantity <= 0) {
        await Cart.deleteOne({ _id: cartItem._id });
      } else {
        await cartItem.save();
      }
    } else {
      if (qty > 0) {
        cartItem = new Cart({
          userId,
          productId,
          title: product.title,
          description: product.description,
          mainImg: product.mainImg,
          size: itemSize,
          quantity: qty,
          price: product.price,
          discount: product.discount
        });
        await cartItem.save();
      }
    }

    const cartDetails = await getFormattedCart(userId);
    res.status(200).json({
      message: "Cart updated successfully!",
      cart: cartDetails
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating cart", error: error.message });
  }
};

// DELETE /api/cart?userId=...&productId=...
const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.query;
    if (!userId || !productId) {
      return res.status(400).json({ message: "User ID and Product/Item ID are required." });
    }

    let deleted = false;
    if (mongoose.Types.ObjectId.isValid(productId)) {
      // First, check if the input parameter matches a Cart entry ID directly
      const cartExists = await Cart.exists({ userId, _id: productId });
      if (cartExists) {
        await Cart.deleteOne({ userId, _id: productId });
        deleted = true;
      } else {
        // Fall back to deleting by product title
        const product = await Product.findById(productId);
        if (product) {
          await Cart.deleteMany({ userId, title: product.title });
          deleted = true;
        }
      }
    }

    if (!deleted) {
      // Otherwise, delete by the cart document ID itself
      await Cart.deleteOne({ userId, _id: productId });
    }

    const cartDetails = await getFormattedCart(userId);
    res.status(200).json({
      message: "Item removed from cart.",
      cart: cartDetails
    });
  } catch (error) {
    res.status(500).json({ message: "Error removing item from cart", error: error.message });
  }
};

// Clear cart helper (called internally or via DELETE /api/cart/clear)
const clearCartInternal = async (userId) => {
  await Cart.deleteMany({ userId });
};

const clearCart = async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ message: "User ID is required." });
    }
    await clearCartInternal(userId);
    res.status(200).json({ message: "Cart cleared.", cart: [] });
  } catch (error) {
    res.status(500).json({ message: "Error clearing cart", error: error.message });
  }
};

module.exports = {
  getCart,
  addToCart,
  removeFromCart,
  clearCart,
  clearCartInternal
};
