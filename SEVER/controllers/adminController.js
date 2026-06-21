/**
 * Admin Controller
 * Handles admin-specific operations:
 *  - Admin registration & login (separate from user auth)
 *  - Dashboard statistics
 *  - User management (list, promote, delete)
 */
const bcrypt = require('bcryptjs');
const jwt    = require('jsonwebtoken');
const Admin  = require('../models/adminModel');
const User   = require('../models/userModel');
const Order  = require('../models/orderModel');
const Product = require('../models/productModel');

// ─── Helper: generate admin JWT ───────────────────────────────────────────────
const generateAdminToken = (id, role = 'admin') => {
  return jwt.sign(
    { id, role, isAdmin: true },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ─── POST /api/admin/register ─────────────────────────────────────────────────
const registerAdmin = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Admin password must be at least 8 characters.' });
    }

    const exists = await Admin.findOne({ email: email.toLowerCase() });
    if (exists) {
      return res.status(400).json({ message: 'An admin with this email already exists.' });
    }

    const salt   = await bcrypt.genSalt(12);
    const hashed = await bcrypt.hash(password, salt);

    const admin = new Admin({
      name,
      email: email.toLowerCase(),
      password: hashed
    });
    await admin.save();

    const token = generateAdminToken(admin._id);

    res.status(201).json({
      message: 'Admin registered successfully!',
      admin: {
        id:          admin._id.toString(),
        name:        admin.name,
        email:       admin.email,
        role:        admin.role,
        isAdmin:     admin.isAdmin,
        permissions: admin.permissions,
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/admin/login ────────────────────────────────────────────────────
const loginAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid admin credentials.' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid admin credentials.' });
    }

    const token = generateAdminToken(admin._id);

    res.status(200).json({
      message: 'Admin login successful!',
      admin: {
        id:          admin._id.toString(),
        name:        admin.name,
        email:       admin.email,
        role:        admin.role,
        isAdmin:     admin.isAdmin,
        permissions: admin.permissions,
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/admin/dashboard  (Admin) ────────────────────────────────────────
const getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalProducts, totalOrders, orders] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Order.find({})
    ]);

    const totalRevenue = orders
      .filter(o => o.orderStatus !== 'cancelled')
      .reduce((sum, o) => {
        const itemSubtotal = (o.price - (o.price * ((o.discount || 0) / 100))) * o.quantity;
        const tax = itemSubtotal * 0.18;
        const shipping = itemSubtotal > 999 ? 0 : 99;
        return sum + (itemSubtotal + tax + shipping);
      }, 0);

    const ordersByStatus = orders.reduce((acc, o) => {
      const statusKey = o.orderStatus || 'order placed';
      acc[statusKey] = (acc[statusKey] || 0) + 1;
      return acc;
    }, {});

    const recentOrders = await Order.find({})
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      stats: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue: Number(totalRevenue.toFixed(2))
      },
      ordersByStatus,
      recentOrders: recentOrders.map(o => {
        const obj = o.toObject();
        obj.id = obj._id.toString();
        return obj;
      })
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/admin/users  (Admin) ───────────────────────────────────────────
const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.status(200).json({
      total: users.length,
      users
    });
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/admin/users/:id/promote  (Admin) ───────────────────────────────
const promoteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.isAdmin = true;
    user.role    = 'admin';
    await user.save();

    res.status(200).json({
      message: `User '${user.name}' has been promoted to admin.`,
      user
    });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE /api/admin/users/:id  (Admin) ────────────────────────────────────
const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.status(200).json({ message: `User '${user.name}' deleted successfully.` });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
  getAllUsers,
  promoteUser,
  deleteUser
};
