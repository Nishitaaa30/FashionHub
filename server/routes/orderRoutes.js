const express = require('express');

const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  markOrderPaid,
  markOrderDelivered,
  getDashboardStats,
} = require('../controllers/orderController');

const {
  protect,
  admin,
} = require('../middleware/authMiddleware');


// Dashboard Stats
router.get(
  '/dashboard/stats',
  protect,
  admin,
  getDashboardStats
);


// Admin - Get All Orders
router.get(
  '/',
  protect,
  admin,
  getAllOrders
);


// Create Order
router.post(
  '/',
  protect,
  createOrder
);


// Get Logged In User Orders
router.get(
  '/myorders',
  protect,
  getMyOrders
);


// Mark Paid
router.put(
  '/:id/pay',
  protect,
  admin,
  markOrderPaid
);


// Mark Delivered
router.put(
  '/:id/deliver',
  protect,
  admin,
  markOrderDelivered
);


// Get Single Order
router.get(
  '/:id',
  protect,
  getOrderById
);

module.exports = router;