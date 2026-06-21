const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// ─── Helper: generate JWT ────────────────────────────────────────────────────
const generateToken = (id, role, isAdmin) => {
  return jwt.sign(
    { id, role, isAdmin },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ─── Helper: format user for response ────────────────────────────────────────
const formatUser = (user, token = null) => {
  const obj = {
    id: user._id.toString(),
    username: user.username,
    email: user.email,
    usertype: user.usertype,
    role: user.role,
    isAdmin: user.isAdmin,
    createdAt: user.createdAt
  };
  if (token) obj.token = token;
  return obj;
};

// ─── POST /api/users/register ─────────────────────────────────────────────────
const registerUser = async (req, res, next) => {
  try {
    const { username, email, password, usertype } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Username, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: 'A user with this email already exists.' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
      usertype: usertype || 'Customer'
    });
    await newUser.save();

    const token = generateToken(newUser._id, newUser.role, newUser.isAdmin);

    res.status(201).json({
      message: 'User registered successfully!',
      user: formatUser(newUser, token)
    });
  } catch (error) {
    next(error);
  }
};

// ─── POST /api/users/login ────────────────────────────────────────────────────
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = generateToken(user._id, user.role, user.isAdmin);

    res.status(200).json({
      message: 'Login successful!',
      user: formatUser(user, token)
    });
  } catch (error) {
    next(error);
  }
};

// ─── GET /api/users/profile  (protected) ─────────────────────────────────────
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }
    res.status(200).json(formatUser(user));
  } catch (error) {
    next(error);
  }
};

// ─── PUT /api/users/profile  (protected) ─────────────────────────────────────
const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.username = req.body.username || user.username;
    user.email = req.body.email ? req.body.email.toLowerCase() : user.email;
    if (req.body.usertype) {
      user.usertype = req.body.usertype;
    }

    if (req.body.password) {
      if (req.body.password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters.' });
      }
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    const updatedUser = await user.save();
    const token = generateToken(updatedUser._id, updatedUser.role, updatedUser.isAdmin);

    res.status(200).json({
      message: 'Profile updated successfully!',
      user: formatUser(updatedUser, token)
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile
};
