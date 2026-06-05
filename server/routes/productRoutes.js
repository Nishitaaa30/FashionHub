const express = require('express');

const {
  createProduct,
  getProducts,
  getProductById,
  createProductReview,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

const {
  protect,
  admin,
} = require('../middleware/authMiddleware');

const router = express.Router();


// Create Product
router.post(
  '/',
  protect,
  admin,
  createProduct
);


// Get All Products
router.get('/', getProducts);


// Get Single Product
router.get('/:id', getProductById);


// Add Review
router.post(
  '/:id/reviews',
  protect,
  createProductReview
);


// Update Product
router.put(
  '/:id',
  protect,
  admin,
  updateProduct
);


// Delete Product
router.delete(
  '/:id',
  protect,
  admin,
  deleteProduct
);

module.exports = router;