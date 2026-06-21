const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const { clearCartInternal } = require('./cartController');

// ─── POST /api/orders ─────────────────────────────────────────────────────────
const createOrder = async (req, res, next) => {
  try {
    const {
      productId,
      items,
      shippingAddress,
      paymentMethod,
      specificRequirements,
      userId,
      size
    } = req.body;

    const resolvedUserId = userId || 'user-guest';
    const address = shippingAddress?.street || req.body.address || 'Address Not Provided';
    const city = shippingAddress?.city || req.body.city || '';
    const state = shippingAddress?.state || req.body.state || '';
    const pincode = shippingAddress?.pincode || req.body.pincode || '502132';
    const mobile = shippingAddress?.mobile || req.body.mobile || '9876543210';
    const payMethod = paymentMethod || req.body.paymentMethod || 'netbanking';

    let orderItems = [];

    // Resolve items from request body
    if (items && items.length > 0) {
      for (const item of items) {
        orderItems.push({
          title: item.product.title || item.product.name,
          description: item.product.description,
          mainImg: item.product.mainImg || item.product.image,
          size: item.size || 'M',
          quantity: item.quantity || 1,
          price: item.product.price,
          discount: item.product.discount || 0
        });
      }
    } else if (productId) {
      const product = await Product.findById(productId);
      if (!product) {
        return res.status(404).json({ message: 'Product not found.' });
      }
      orderItems.push({
        title: product.title,
        description: product.description,
        mainImg: product.mainImg,
        size: size || 'M',
        quantity: 1,
        price: product.price,
        discount: product.discount || 0
      });
    } else {
      return res.status(400).json({ message: 'Order must contain items or a productId.' });
    }

    const orderDate = new Date().toISOString().split('T')[0];
    const deliveryDateStr = new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toDateString();

    let savedOrders = [];
    let subtotal = 0;

    // Create a flat database document for each ordered item
    for (const item of orderItems) {
      const finalPrice = item.price - (item.price * (item.discount / 100));
      subtotal += finalPrice * item.quantity;

      const orderDoc = new Order({
        userId: resolvedUserId,
        name: shippingAddress?.fullName || req.body.name || 'User Name',
        email: shippingAddress?.email || req.body.email || 'user@example.com',
        mobile,
        address: `${address} ${city} ${state}`.trim(),
        pincode,
        title: item.title,
        description: item.description,
        mainImg: item.mainImg,
        size: item.size,
        quantity: item.quantity,
        price: item.price,
        discount: item.discount,
        paymentMethod: payMethod,
        orderDate,
        deliveryDate: deliveryDateStr,
        orderStatus: 'order placed'
      });

      const saved = await orderDoc.save();
      savedOrders.push(saved);
    }

    // Pricing calculation matching Indian standard GST details
    const tax = Number((subtotal * 0.18).toFixed(2));
    const shippingCost = subtotal > 999 ? 0 : 99;
    const totalAmount = Number((subtotal + tax + shippingCost).toFixed(2));

    // Clear cart for authenticated users
    if (resolvedUserId !== 'user-guest') {
      await clearCartInternal(resolvedUserId);
    }

    // Return compatibility response containing items array for frontend order confirmation screen
    res.status(201).json({
      message: 'Order placed successfully!',
      order: {
        _id: savedOrders[0]._id.toString(),
        id: savedOrders[0]._id.toString(),
        status: savedOrders[0].orderStatus,
        paymentMethod: savedOrders[0].paymentMethod,
        estimatedDelivery: savedOrders[0].deliveryDate,
        specificRequirements: specificRequirements || 'None',
        shippingAddress: {
          fullName: savedOrders[0].name,
          street: savedOrders[0].address,
          city: '',
          state: '',
          pincode: savedOrders[0].pincode,
          mobile: savedOrders[0].mobile
        },
        pricing: {
          subtotal,
          tax,
          shipping: shippingCost,
          total: totalAmount
        },
        items: savedOrders.map(o => ({
          name: o.title,
          image: o.mainImg,
          quantity: o.quantity,
          finalPrice: o.price - (o.price * (o.discount / 100))
        }))
      }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders?userId=...
const getOrders = async (req, res, next) => {
  try {
    const { userId } = req.query;
    const query = userId ? { userId } : {};
    const orders = await Order.find(query).sort({ createdAt: -1 });

    // Format output response fields so that the frontend can read them directly
    const formatted = orders.map(o => ({
      _id: o._id.toString(),
      id: o._id.toString(),
      userId: o.userId,
      name: o.name,
      email: o.email,
      mobile: o.mobile,
      address: o.address,
      pincode: o.pincode,
      title: o.title,
      description: o.description,
      mainImg: o.mainImg,
      size: o.size,
      quantity: o.quantity,
      price: o.price,
      discount: o.discount,
      paymentMethod: o.paymentMethod,
      orderDate: o.orderDate,
      deliveryDate: o.deliveryDate,
      status: o.orderStatus,
      orderStatus: o.orderStatus,
      createdAt: o.createdAt,
      // Frontend invoice compatibility
      pricing: {
        subtotal: o.price - (o.price * (o.discount / 100)),
        tax: (o.price - (o.price * (o.discount / 100))) * 0.18,
        shipping: (o.price - (o.price * (o.discount / 100))) > 999 ? 0 : 99,
        total: (o.price - (o.price * (o.discount / 100))) * 1.18 + ((o.price - (o.price * (o.discount / 100))) > 999 ? 0 : 99)
      }
    }));

    res.status(200).json(formatted);
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/:id
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    res.status(200).json(order);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/orders/:id (Cancel Order)
const cancelOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    order.orderStatus = 'cancelled';
    await order.save();
    res.status(200).json({ message: 'Order cancelled successfully.', order });
  } catch (error) {
    next(error);
  }
};

// GET /api/orders/admin/all
const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });
    res.status(200).json({
      total: orders.length,
      orders
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/orders/:id/status
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }
    order.orderStatus = status;
    await order.save();
    res.status(200).json({ message: `Order status updated to ${status}.`, order });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
};
