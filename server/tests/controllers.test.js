const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const mockUserModel = {
  findOne: jest.fn(),
  findById: jest.fn(),
  countDocuments: jest.fn(),
  create: jest.fn(),
};

const mockProductModel = {
  create: jest.fn(),
  find: jest.fn(),
  findById: jest.fn(),
  countDocuments: jest.fn(),
};

const mockOrderModel = {
  create: jest.fn(),
  find: jest.fn(),
  findById: jest.fn(),
  countDocuments: jest.fn(),
};

const mockRazorpayOrderCreate = jest.fn();

jest.mock('../models/User', () => mockUserModel);
jest.mock('../models/Product', () => mockProductModel);
jest.mock('../models/Order', () => mockOrderModel);
jest.mock('razorpay', () => {
  return jest.fn().mockImplementation(() => ({
    orders: {
      create: mockRazorpayOrderCreate,
    },
  }));
});
jest.mock('bcryptjs', () => ({
  genSalt: jest.fn(),
  hash: jest.fn(),
  compare: jest.fn(),
}));
jest.mock('jsonwebtoken', () => ({
  sign: jest.fn(),
}));

const authController = require('../controllers/authController');
const productController = require('../controllers/productController');
const cartController = require('../controllers/cartController');
const wishlistController = require('../controllers/wishlistController');
const orderController = require('../controllers/orderController');
const paymentController = require('../controllers/paymentController');

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  res.send = jest.fn().mockReturnValue(res);
  return res;
};

beforeAll(() => {
  process.env.JWT_SECRET = 'test-secret';
  process.env.RAZORPAY_KEY_ID = 'key_id';
  process.env.RAZORPAY_KEY_SECRET = 'key_secret';
});

beforeEach(() => {
  jest.clearAllMocks();
});

describe('Auth Controller', () => {
  test('registerUser returns 201 when registration succeeds', async () => {
    mockUserModel.findOne.mockResolvedValue(null);
    bcrypt.genSalt.mockResolvedValue('salt');
    bcrypt.hash.mockResolvedValue('hashed-password');
    mockUserModel.create.mockResolvedValue({ _id: 'user1', name: 'Test', email: 'test@example.com' });
    jwt.sign.mockReturnValue('jwt-token');

    const req = { body: { name: 'Test', email: 'test@example.com', password: 'password' } };
    const res = mockResponse();

    await authController.registerUser(req, res);

    expect(mockUserModel.findOne).toHaveBeenCalledWith({ email: 'test@example.com' });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'User registered successfully', token: 'jwt-token' }));
  });

  test('registerUser returns 400 when user already exists', async () => {
    mockUserModel.findOne.mockResolvedValue({ email: 'test@example.com' });

    const req = { body: { name: 'Test', email: 'test@example.com', password: 'password' } };
    const res = mockResponse();

    await authController.registerUser(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'User already exists' });
  });

  test('loginUser returns 400 for invalid user', async () => {
    mockUserModel.findOne.mockResolvedValue(null);

    const req = { body: { email: 'test@example.com', password: 'password' } };
    const res = mockResponse();

    await authController.loginUser(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid credentials' });
  });

  test('loginUser returns 400 for invalid password', async () => {
    mockUserModel.findOne.mockResolvedValue({ password: 'hashed-password' });
    bcrypt.compare.mockResolvedValue(false);

    const req = { body: { email: 'test@example.com', password: 'wrong-password' } };
    const res = mockResponse();

    await authController.loginUser(req, res);

    expect(bcrypt.compare).toHaveBeenCalledWith('wrong-password', 'hashed-password');
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Invalid credentials' });
  });

  test('loginUser returns 200 when credentials are valid', async () => {
    mockUserModel.findOne.mockResolvedValue({ _id: 'user1', password: 'hashed-password' });
    bcrypt.compare.mockResolvedValue(true);
    jwt.sign.mockReturnValue('jwt-token');

    const req = { body: { email: 'test@example.com', password: 'password' } };
    const res = mockResponse();

    await authController.loginUser(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ message: 'Login successful', token: 'jwt-token' }));
  });
});

describe('Product Controller', () => {
  test('createProduct returns created product', async () => {
    const product = { _id: 'prod1', name: 'Test Product' };
    mockProductModel.create.mockResolvedValue(product);

    const req = { body: { name: 'Test Product' }, user: { _id: 'user1' } };
    const res = mockResponse();

    await productController.createProduct(req, res);

    expect(mockProductModel.create).toHaveBeenCalledWith({ name: 'Test Product', user: 'user1' });
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(product);
  });

  test('getProducts returns products and totalProducts count', async () => {
    const products = [{ name: 'A' }, { name: 'B' }];
    mockProductModel.find.mockResolvedValue(products);

    const req = { query: {} };
    const res = mockResponse();

    await productController.getProducts(req, res);

    expect(mockProductModel.find).toHaveBeenCalledWith({});
    expect(res.json).toHaveBeenCalledWith({ products, totalProducts: 2 });
  });

  test('getProductById returns 404 when product missing', async () => {
    mockProductModel.findById.mockResolvedValue(null);

    const req = { params: { id: 'prod1' } };
    const res = mockResponse();

    await productController.getProductById(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product not found' });
  });

  test('getProductById returns product when found', async () => {
    const product = { _id: 'prod1' };
    mockProductModel.findById.mockResolvedValue(product);

    const req = { params: { id: 'prod1' } };
    const res = mockResponse();

    await productController.getProductById(req, res);

    expect(res.json).toHaveBeenCalledWith(product);
  });

  test('createProductReview handles not found product', async () => {
    mockProductModel.findById.mockResolvedValue(null);

    const req = { params: { id: 'prod1' }, body: { rating: 5, comment: 'Great' }, user: { _id: 'user1', name: 'Tester' } };
    const res = mockResponse();

    await productController.createProductReview(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product not found' });
  });

  test('createProductReview handles already reviewed product', async () => {
    const product = {
      reviews: [{ user: 'user1' }],
      save: jest.fn(),
    };
    mockProductModel.findById.mockResolvedValue(product);

    const req = { params: { id: 'prod1' }, body: { rating: 5, comment: 'Great' }, user: { _id: 'user1', name: 'Tester' } };
    const res = mockResponse();

    await productController.createProductReview(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product already reviewed' });
  });

  test('createProductReview saves a review successfully', async () => {
    const product = {
      reviews: [],
      numReviews: 0,
      ratings: 0,
      save: jest.fn().mockResolvedValue(),
    };
    mockProductModel.findById.mockResolvedValue(product);

    const req = { params: { id: 'prod1' }, body: { rating: 4, comment: 'Nice' }, user: { _id: 'user1', name: 'Tester' } };
    const res = mockResponse();

    await productController.createProductReview(req, res);

    expect(product.reviews.length).toBe(1);
    expect(product.numReviews).toBe(1);
    expect(product.ratings).toBe(4);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ success: true, message: 'Review added successfully' });
  });

  test('updateProduct returns 404 when product missing', async () => {
    mockProductModel.findById.mockResolvedValue(null);
    const req = { params: { id: 'prod1' }, body: {} };
    const res = mockResponse();

    await productController.updateProduct(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product not found' });
  });

  test('updateProduct saves updated product', async () => {
    const product = {
      name: 'A',
      brand: 'B',
      category: 'C',
      description: 'D',
      price: 1,
      stock: 1,
      sizes: [],
      images: [],
      save: jest.fn().mockResolvedValue('updated'),
    };
    mockProductModel.findById.mockResolvedValue(product);

    const req = { params: { id: 'prod1' }, body: { name: 'Updated' } };
    const res = mockResponse();

    await productController.updateProduct(req, res);

    expect(product.name).toBe('Updated');
    expect(res.json).toHaveBeenCalledWith('updated');
  });

  test('deleteProduct returns 404 when product missing', async () => {
    mockProductModel.findById.mockResolvedValue(null);
    const req = { params: { id: 'prod1' } };
    const res = mockResponse();

    await productController.deleteProduct(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product not found' });
  });

  test('deleteProduct removes the product successfully', async () => {
    const product = { deleteOne: jest.fn().mockResolvedValue() };
    mockProductModel.findById.mockResolvedValue(product);
    const req = { params: { id: 'prod1' } };
    const res = mockResponse();

    await productController.deleteProduct(req, res);

    expect(product.deleteOne).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith({ message: 'Product deleted successfully' });
  });
});

describe('Cart Controller', () => {
  test('addToCart returns 404 when product missing', async () => {
    mockUserModel.findById.mockResolvedValue({ cart: [], save: jest.fn() });
    mockProductModel.findById.mockResolvedValue(null);

    const req = { body: { productId: 'prod1', quantity: 1 }, user: { _id: 'user1' } };
    const res = mockResponse();

    await cartController.addToCart(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product not found' });
  });

  test('addToCart adds new product when item is not in cart', async () => {
    const user = { cart: [], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);
    mockProductModel.findById.mockResolvedValue({ _id: 'prod1' });

    const req = { body: { productId: 'prod1', quantity: 2 }, user: { _id: 'user1' } };
    const res = mockResponse();

    await cartController.addToCart(req, res);

    expect(user.cart).toEqual([{ product: 'prod1', quantity: 2 }]);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product added to cart', cart: user.cart });
  });

  test('addToCart increments quantity when item already exists', async () => {
    const user = { cart: [{ product: 'prod1', quantity: 1 }], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);
    mockProductModel.findById.mockResolvedValue({ _id: 'prod1' });

    const req = { body: { productId: 'prod1', quantity: 2 }, user: { _id: 'user1' } };
    const res = mockResponse();

    await cartController.addToCart(req, res);

    expect(user.cart[0].quantity).toBe(3);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product added to cart', cart: user.cart });
  });

  test('getCart returns populated cart', async () => {
    const user = { cart: [{ product: 'prod1', quantity: 1 }] };
    mockUserModel.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(user) });

    const req = { user: { _id: 'user1' } };
    const res = mockResponse();

    await cartController.getCart(req, res);

    expect(res.json).toHaveBeenCalledWith(user.cart);
  });

  test('removeFromCart removes matching item', async () => {
    const user = { cart: [{ product: 'prod1' }, { product: 'prod2' }], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);

    const req = { params: { id: 'prod1' }, user: { _id: 'user1' } };
    const res = mockResponse();

    await cartController.removeFromCart(req, res);

    expect(user.cart).toEqual([{ product: 'prod2' }]);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product removed from cart', cart: user.cart });
  });

  test('updateCartQuantity returns 404 when item does not exist', async () => {
    const user = { cart: [], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);

    const req = { params: { id: 'prod1' }, body: { quantity: 3 }, user: { _id: 'user1' } };
    const res = mockResponse();

    await cartController.updateCartQuantity(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Cart item not found' });
  });

  test('updateCartQuantity updates the item quantity', async () => {
    const user = { cart: [{ product: 'prod1', quantity: 1 }], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);

    const req = { params: { id: 'prod1' }, body: { quantity: 5 }, user: { _id: 'user1' } };
    const res = mockResponse();

    await cartController.updateCartQuantity(req, res);

    expect(user.cart[0].quantity).toBe(5);
    expect(res.json).toHaveBeenCalledWith(user.cart);
  });
});

describe('Wishlist Controller', () => {
  test('addToWishlist returns 404 when product missing', async () => {
    mockUserModel.findById.mockResolvedValue({ wishlist: [], save: jest.fn() });
    mockProductModel.findById.mockResolvedValue(null);

    const req = { body: { productId: 'prod1' }, user: { _id: 'user1' } };
    const res = mockResponse();

    await wishlistController.addToWishlist(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product not found' });
  });

  test('addToWishlist returns 400 when already in wishlist', async () => {
    const user = { wishlist: ['prod1'], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);
    mockProductModel.findById.mockResolvedValue({ _id: 'prod1' });

    const req = { body: { productId: 'prod1' }, user: { _id: 'user1' } };
    const res = mockResponse();

    await wishlistController.addToWishlist(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product already in wishlist' });
  });

  test('addToWishlist adds an item successfully', async () => {
    const user = { wishlist: [], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);
    mockProductModel.findById.mockResolvedValue({ _id: 'prod1' });

    const req = { body: { productId: 'prod1' }, user: { _id: 'user1' } };
    const res = mockResponse();

    await wishlistController.addToWishlist(req, res);

    expect(user.wishlist).toEqual(['prod1']);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product added to wishlist', wishlist: user.wishlist });
  });

  test('getWishlist returns populated wishlist', async () => {
    const user = { wishlist: ['prod1'] };
    mockUserModel.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(user) });

    const req = { user: { _id: 'user1' } };
    const res = mockResponse();

    await wishlistController.getWishlist(req, res);

    expect(res.json).toHaveBeenCalledWith(user.wishlist);
  });

  test('removeFromWishlist filters out specified item', async () => {
    const user = { wishlist: ['prod1', 'prod2'], save: jest.fn() };
    mockUserModel.findById.mockResolvedValue(user);

    const req = { params: { id: 'prod1' }, user: { _id: 'user1' } };
    const res = mockResponse();

    await wishlistController.removeFromWishlist(req, res);

    expect(user.wishlist).toEqual(['prod2']);
    expect(res.json).toHaveBeenCalledWith({ message: 'Product removed from wishlist', wishlist: user.wishlist });
  });
});

describe('Order Controller', () => {
  test('createOrder returns 400 when no items', async () => {
    const req = { body: { orderItems: [] }, user: { _id: 'user1' } };
    const res = mockResponse();

    await orderController.createOrder(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'No order items' });
  });

  test('createOrder returns 400 when shipping address is missing', async () => {
    const req = {
      body: { orderItems: [{ product: 'prod1' }], shippingAddress: { city: 'City' }, paymentMethod: 'COD', totalPrice: 100 },
      user: { _id: 'user1' },
    };
    const res = mockResponse();

    await orderController.createOrder(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: 'Shipping address is required' });
  });

  test('createOrder creates an order successfully', async () => {
    const order = { _id: 'order1', totalPrice: 100 };
    mockOrderModel.create.mockResolvedValue(order);

    const req = {
      body: {
        orderItems: [{ product: 'prod1', quantity: 1 }],
        shippingAddress: { address: '123 St', city: 'City', postalCode: '12345', country: 'IN' },
        paymentMethod: 'COD',
        totalPrice: 100,
      },
      user: { _id: 'user1' },
    };
    const res = mockResponse();

    await orderController.createOrder(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ success: true, order });
  });

  test('getMyOrders returns orders list', async () => {
    const orders = [{ _id: 'order1' }];
    mockOrderModel.find.mockReturnValue({ sort: jest.fn().mockReturnValue({ populate: jest.fn().mockResolvedValue(orders) }) });

    const req = { user: { _id: 'user1' } };
    const res = mockResponse();

    await orderController.getMyOrders(req, res);

    expect(res.json).toHaveBeenCalledWith({ success: true, count: orders.length, orders });
  });

  test('getOrderById returns 404 when order missing', async () => {
    mockOrderModel.findById.mockReturnValue({ populate: jest.fn().mockResolvedValue(null) });
    const req = { params: { id: 'order1' } };
    const res = mockResponse();

    await orderController.getOrderById(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ success: false, message: 'Order not found' });
  });

  test('getOrderById returns order when found', async () => {
    const order = { _id: 'order1' };
    const populate = jest.fn().mockResolvedValue(order);
    mockOrderModel.findById.mockReturnValue({ populate });

    const req = { params: { id: 'order1' } };
    const res = mockResponse();

    await orderController.getOrderById(req, res);

    expect(res.json).toHaveBeenCalledWith({ success: true, order });
  });

  test('getAllOrders returns all orders', async () => {
    const orders = [{ _id: 'order1' }];
    mockOrderModel.find.mockReturnValue({ populate: jest.fn().mockReturnValue({ sort: jest.fn().mockResolvedValue(orders) }) });

    const req = {};
    const res = mockResponse();

    await orderController.getAllOrders(req, res);

    expect(res.json).toHaveBeenCalledWith({ success: true, count: orders.length, orders });
  });

  test('markOrderPaid returns 404 when order missing', async () => {
    mockOrderModel.findById.mockResolvedValue(null);

    const req = { params: { id: 'order1' } };
    const res = mockResponse();

    await orderController.markOrderPaid(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Order not found' });
  });

  test('markOrderPaid updates order payment fields', async () => {
    const order = { isPaid: false, paidAt: null, save: jest.fn().mockResolvedValue() };
    mockOrderModel.findById.mockResolvedValue(order);

    const req = { params: { id: 'order1' } };
    const res = mockResponse();

    await orderController.markOrderPaid(req, res);

    expect(order.isPaid).toBe(true);
    expect(order.paidAt).toBeTruthy();
    expect(res.json).toHaveBeenCalledWith({ success: true, order });
  });

  test('markOrderDelivered returns 404 when order missing', async () => {
    mockOrderModel.findById.mockResolvedValue(null);

    const req = { params: { id: 'order1' } };
    const res = mockResponse();

    await orderController.markOrderDelivered(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Order not found' });
  });

  test('markOrderDelivered updates delivery fields', async () => {
    const order = { isDelivered: false, deliveredAt: null, save: jest.fn().mockResolvedValue() };
    mockOrderModel.findById.mockResolvedValue(order);

    const req = { params: { id: 'order1' } };
    const res = mockResponse();

    await orderController.markOrderDelivered(req, res);

    expect(order.isDelivered).toBe(true);
    expect(order.deliveredAt).toBeTruthy();
    expect(res.json).toHaveBeenCalledWith({ success: true, order });
  });

  test('getDashboardStats returns aggregated totals', async () => {
    mockProductModel.countDocuments.mockResolvedValue(5);
    mockUserModel.countDocuments.mockResolvedValue(3);
    mockOrderModel.countDocuments.mockResolvedValue(2);
    mockOrderModel.find.mockResolvedValue([{ totalPrice: 100 }, { totalPrice: 200 }]);

    const req = {};
    const res = mockResponse();

    await orderController.getDashboardStats(req, res);

    expect(res.json).toHaveBeenCalledWith({ totalProducts: 5, totalUsers: 3, totalOrders: 2, totalRevenue: 300 });
  });
});

describe('Payment Controller', () => {
  test('createRazorpayOrder returns created order payload', async () => {
    mockRazorpayOrderCreate.mockResolvedValue({ id: 'razorpay_order_1', amount: 50000 });

    const req = { body: { amount: 500 } };
    const res = mockResponse();

    await paymentController.createRazorpayOrder(req, res);

    expect(mockRazorpayOrderCreate).toHaveBeenCalledWith({ amount: 50000, currency: 'INR', receipt: expect.stringContaining('receipt_') });
    expect(res.json).toHaveBeenCalledWith({ id: 'razorpay_order_1', amount: 50000 });
  });
});
