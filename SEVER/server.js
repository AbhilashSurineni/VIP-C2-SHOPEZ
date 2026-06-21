const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const userRoutes = require('./routes/userRoutes');
const cartRoutes = require('./routes/cartRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to Database before handling requests
connectDB();

// Enable CORS for frontend requests
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

// Parse JSON request bodies
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/admin', adminRoutes);

// Base route for API status check
app.get('/', (req, res) => {
  res.status(200).json({
    status: "online",
    message: "ShopEZ E-Commerce API is running smoothly with MongoDB",
    endpoints: {
      products: "/api/products",
      orders: "/api/orders",
      users: "/api/users",
      cart: "/api/cart",
      admin: "/api/admin"
    }
  });
});

// Centralized error handling middleware
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`  ShopEZ Backend Server is running!`);
  console.log(`  Port: http://localhost:${PORT}`);
  console.log(`=========================================`);
});
