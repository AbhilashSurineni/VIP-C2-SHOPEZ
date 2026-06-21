const mongoose = require('mongoose');

const cartSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    productId: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    mainImg: { type: String, required: true },
    size: { type: String, default: 'M' },
    quantity: { type: Number, required: true, default: 1 },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cart', cartSchema);
