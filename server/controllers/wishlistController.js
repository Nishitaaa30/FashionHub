const User = require('../models/User');
const Product = require('../models/Product');


// Add To Wishlist
const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;

    const user = await User.findById(
      req.user._id
    );

    const productExists =
      await Product.findById(productId);

    if (!productExists) {
      return res.status(404).json({
        message: 'Product not found',
      });
    }

    // Check already exists
    const alreadyExists =
      user.wishlist.includes(productId);

    if (alreadyExists) {
      return res.status(400).json({
        message:
          'Product already in wishlist',
      });
    }

    user.wishlist.push(productId);

    await user.save();

    res.json({
      message:
        'Product added to wishlist',
      wishlist: user.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Get Wishlist
const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(
      req.user._id
    ).populate('wishlist');

    res.json(user.wishlist);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


// Remove From Wishlist
const removeFromWishlist = async (
  req,
  res
) => {
  try {
    const user = await User.findById(
      req.user._id
    );

    user.wishlist =
      user.wishlist.filter(
        (item) =>
          item.toString() !== req.params.id
      );

    await user.save();

    res.json({
      message:
        'Product removed from wishlist',
      wishlist: user.wishlist,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
};