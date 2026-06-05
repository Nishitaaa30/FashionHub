const express = require('express');

const router = express.Router();

const {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity,
} = require('../controllers/cartController');

const {
  protect,
} = require('../middleware/authMiddleware');


// Add To Cart
router.post('/', protect, addToCart);


// Get Cart
router.get('/', protect, getCart);


// Remove From Cart
router.delete(
  '/:id',
  protect,
  removeFromCart
);

router.put(
  '/:id',
  protect,
  updateCartQuantity
);
module.exports = router;