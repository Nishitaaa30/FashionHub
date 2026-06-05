const express = require('express');

const router = express.Router();

const upload = require('../middleware/uploadMiddleware');

const {
  protect,
  admin,
} = require('../middleware/authMiddleware');


// Upload Image Route
router.post(
  '/',
  protect,
  admin,
  upload.single('image'),
  (req, res) => {
    res.json({
      message: 'Image uploaded successfully',
      image: `/${req.file.path}`,
    });
  }
);

module.exports = router;