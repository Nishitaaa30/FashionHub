const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const cartRoutes = require('./routes/cartRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const orderRoutes = require('./routes/orderRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

const { protect } = require('./middleware/authMiddleware');

const app = express();


// Middlewares
app.use(cors());
app.use(express.json());


// Static Upload Folder
app.use(
  '/uploads',
  express.static(
    path.join(__dirname, '/uploads')
  )
);


// Routes
app.use('/api/auth', authRoutes);

app.use('/api/products', productRoutes);

app.use('/api/upload', uploadRoutes);

app.use('/api/cart', cartRoutes);

app.use('/api/wishlist', wishlistRoutes);

app.use('/api/orders', orderRoutes);

app.use('/api/payment', paymentRoutes);


// Test Route
app.get('/', (req, res) => {
  res.send('Myntra Clone API Running');
});


// Protected Route
app.get('/api/profile', protect, (req, res) => {
  res.json({
    message: 'Protected profile route',
    user: req.user,
  });
});

module.exports = app;