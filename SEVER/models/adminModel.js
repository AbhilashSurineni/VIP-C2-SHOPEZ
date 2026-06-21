/**
 * Admin Model
 *
 * Separate collection for dedicated admin accounts.
 * Admins have elevated privileges to manage products, users, and orders.
 */
const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Admin name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Admin email is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Admin password must be at least 8 characters']
    },
    role: {
      type: String,
      default: 'admin'
    },
    isAdmin: {
      type: Boolean,
      default: true
    },
    permissions: {
      manageProducts: { type: Boolean, default: true },
      manageOrders:   { type: Boolean, default: true },
      manageUsers:    { type: Boolean, default: true }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Admin', adminSchema);
