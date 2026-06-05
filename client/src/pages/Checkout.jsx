import {
  useState,
  useContext,
} from 'react';

import { useNavigate } from 'react-router-dom';
import axios from 'axios';

import { CartContext } from '../context/CartContext';

function Checkout() {
  const navigate = useNavigate();

  const {
    cartItems,
    clearCart,
  } = useContext(CartContext);

  const [address, setAddress] =
    useState('');

  const [city, setCity] =
    useState('');

  const [postalCode, setPostalCode] =
    useState('');

  const [country, setCountry] =
    useState('');

  const [paymentMethod, setPaymentMethod] =
    useState('Cash On Delivery');

  console.log('Checkout Cart:', cartItems);

  const totalPrice = cartItems.reduce(
    (acc, item) =>
      acc +
      item.product.price *
        item.quantity,
    0
  );

  const handleRazorpayPayment =
  async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      const {
        data: razorpayOrder,
      } = await axios.post(
        'http://localhost:5000/api/payment/create-order',
        {
          amount: totalPrice,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      const options = {
        key: 'rzp_test_SxePOzJRvLrFOb',

        amount:
          razorpayOrder.amount,

        currency:
          razorpayOrder.currency,

        name: 'FashionHub',

        description:
          'Order Payment',

        order_id:
          razorpayOrder.id,

        handler:
          async function (
            response
          ) {
            await placeOrder();

            alert(
              'Payment Successful'
            );
          },

        prefill: {
          name:
            userInfo.name ||
            'Customer',

          email:
            userInfo.email ||
            '',
        },

        theme: {
          color: '#ec4899',
        },
      };

      const razorpay =
        new window.Razorpay(
          options
        );

      razorpay.open();

    } catch (error) {
      console.log(error);

      alert(
        'Failed to initialize payment'
      );
    }
  };

  const placeOrder = async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      if (!userInfo || !userInfo.token) {
        alert('Please login again');
        navigate('/login');
        return;
      }

      const orderData = {
        orderItems: cartItems.map(
          (item) => ({
            product:
              item.product._id,
            name:
              item.product.name,
            image:
              item.product.images?.[0] ||
              '',
            price:
              item.product.price,
            quantity:
              item.quantity,
          })
        ),

        shippingAddress: {
          address,
          city,
          postalCode,
          country,
        },

        paymentMethod,

        totalPrice,
      };

      const response =
        await axios.post(
          'http://localhost:5000/api/orders',
          orderData,
          {
            headers: {
              Authorization: `Bearer ${userInfo.token}`,
            },
          }
        );

      console.log(
        'ORDER CREATED:',
        response.data
      );

      alert(
        'Order placed successfully!'
      );

      clearCart();

      navigate('/myorders');
    } catch (error) {
      console.log(
        'ORDER ERROR:',
        error
      );

      console.log(
        'SERVER RESPONSE:',
        error.response?.data
      );

      alert(
        error.response?.data
          ?.message ||
          error.message ||
          'Failed to place order'
      );
    }
  };

  if (cartItems.length === 0) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Cart is Empty
      </h1>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-8">
        Checkout
      </h1>

      <div className="grid md:grid-cols-2 gap-10">

        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Shipping Details
          </h2>

          <input
            type="text"
            placeholder="Address"
            className="border p-3 w-full mb-4 rounded"
            value={address}
            onChange={(e) =>
              setAddress(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="City"
            className="border p-3 w-full mb-4 rounded"
            value={city}
            onChange={(e) =>
              setCity(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Postal Code"
            className="border p-3 w-full mb-4 rounded"
            value={postalCode}
            onChange={(e) =>
              setPostalCode(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Country"
            className="border p-3 w-full mb-4 rounded"
            value={country}
            onChange={(e) =>
              setCountry(
                e.target.value
              )
            }
          />

          <select
  className="border p-3 w-full rounded"
  value={paymentMethod}
  onChange={(e) =>
    setPaymentMethod(
      e.target.value
    )
  }
>
  <option>
    Cash On Delivery
  </option>

  <option>
    Razorpay
  </option>
</select>

        </div>

        <div>

          <h2 className="text-2xl font-semibold mb-4">
            Order Summary
          </h2>

          {cartItems.map((item) => (
            <div
              key={
                item.product._id
              }
              className="flex justify-between mb-3 border-b pb-2"
            >
              <span>
                {
                  item.product.name
                }{' '}
                x{' '}
                {
                  item.quantity
                }
              </span>

              <span>
                ₹
                {item.product.price *
                  item.quantity}
              </span>
            </div>
          ))}

          <h3 className="text-2xl font-bold mt-6">
            Total: ₹
            {totalPrice}
          </h3>

        <button
        onClick={() => {
            if (
            paymentMethod ===
            'Razorpay'
            ) {
            handleRazorpayPayment();
            } else {
            placeOrder();
            }
        }}
        className="bg-green-500 text-white w-full py-3 rounded mt-6 hover:bg-green-600"
        >
        {paymentMethod ===
        'Razorpay'
            ? 'Pay Now'
            : 'Place Order'}
        </button>

        </div>

      </div>

    </div>
  );
}

export default Checkout;