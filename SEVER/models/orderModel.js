const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    address: { type: String, required: true },
    pincode: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    mainImg: { type: String, required: true },
    size: { type: String, default: 'M' },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    paymentMethod: { type: String, required: true },
    orderDate: { type: String, required: true },
    deliveryDate: { type: String, required: true },
    orderStatus: { type: String, default: 'order placed' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Orders', orderSchema);
