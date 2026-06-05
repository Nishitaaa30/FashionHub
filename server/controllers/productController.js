const Product = require('../models/Product');


// Create Product
const createProduct = async (req, res) => {
  try {
    const product = await Product.create({
      ...req.body,
      user: req.user._id,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get All Products
const getProducts = async (req, res) => {
  try {
    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    const category = req.query.category
      ? {
          category: req.query.category,
        }
      : {};

    const brand = req.query.brand
      ? {
          brand: req.query.brand,
        }
      : {};

    const filters = {
      ...keyword,
      ...category,
      ...brand,
    };

    const products = await Product.find(filters);

    res.json({
      products,
      totalProducts: products.length,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Single Product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    res.json(product);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Create Product Review
const createProductReview = async (
  req,
  res
) => {
  try {
    const { rating, comment } = req.body;

    const product =
      await Product.findById(
        req.params.id
      );

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    const alreadyReviewed =
      product.reviews.find(
        (review) =>
          review.user.toString() ===
          req.user._id.toString()
      );

    if (alreadyReviewed) {
      return res.status(400).json({
        message:
          'Product already reviewed',
      });
    }

    const review = {
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
    };

    product.reviews.push(review);

    product.numReviews =
      product.reviews.length;

    product.ratings =
      product.reviews.reduce(
        (acc, item) =>
          acc + item.rating,
        0
      ) / product.reviews.length;

    await product.save();

    res.status(201).json({
      success: true,
      message:
        'Review added successfully',
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Update Product
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    product.name =
      req.body.name || product.name;

    product.brand =
      req.body.brand || product.brand;

    product.category =
      req.body.category ||
      product.category;

    product.description =
      req.body.description ||
      product.description;

    product.price =
      req.body.price || product.price;

    product.stock =
      req.body.stock || product.stock;

    product.sizes =
      req.body.sizes || product.sizes;

    product.images =
      req.body.images || product.images;

    const updatedProduct =
      await product.save();

    res.json(updatedProduct);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Delete Product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(
      req.params.id
    );

    if (!product) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    await product.deleteOne();

    res.json({
      message:
        'Product deleted successfully',
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


module.exports = {
  createProduct,
  getProducts,
  getProductById,
  createProductReview,
  updateProduct,
  deleteProduct,
};