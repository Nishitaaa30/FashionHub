const User = require('../models/User');
const Product = require('../models/Product');


// Add To Cart
const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const user = await User.findById(
      req.user._id
    );

    const productExists = await Product.findById(
      productId
    );

    if (!productExists) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    // Check if product already exists in cart
    const itemExists = user.cart.find(
      (item) =>
        item.product.toString() === productId
    );

    if (itemExists) {
      itemExists.quantity += quantity || 1;
    } else {
      user.cart.push({
        product: productId,
        quantity: quantity || 1,
      });
    }

    await user.save();

    res.json({
      message: 'Product added to cart',
      cart: user.cart,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Cart
const getCart = async (req, res) => {
  try {
    const user = await User.findById(
      req.user._id
    ).populate('cart.product');

    res.json(user.cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};




// Remove From Cart
const removeFromCart = async (req, res) => {
  try {
    const user = await User.findById(
      req.user._id
    );

    user.cart = user.cart.filter(
      (item) =>
        item.product.toString() !== req.params.id
    );

    await user.save();

    res.json({
      message: 'Product removed from cart',
      cart: user.cart,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};// Update Cart Quantity
const updateCartQuantity = async (
  req,
  res
) => {
  try {
    const { quantity } = req.body;

    const user = await User.findById(
      req.user._id
    );

    const item = user.cart.find(
      (item) =>
        item.product.toString() ===
        req.params.id
    );

    if (!item) {
      return res.status(404).json({
        message: 'Cart item not found',
      });
    }

    item.quantity = quantity;

    await user.save();

    res.json(user.cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};



module.exports = {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity,
};