import { useEffect, useState } from 'react';
import axios from 'axios';

function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      if (!userInfo?.token) {
        alert('Please login first');
        return;
      }

      const response = await axios.get(
        'http://localhost:5000/api/orders/myorders',
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      console.log('Orders Response:', response.data);

      setOrders(response.data.orders || []);

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          'Failed to fetch orders'
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">
          No orders found.
        </p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            className="border rounded-lg p-5 mb-5 shadow-md bg-white"
          >

            <h2 className="font-bold text-lg">
              Order ID
            </h2>

            <p className="text-gray-600 break-all">
              {order._id}
            </p>

            <p className="mt-3">
              Total:
              <span className="font-bold text-pink-500">
                {' '}
                ₹{order.totalPrice}
              </span>
            </p>

            <p>
              Payment Method:
              {' '}
              {order.paymentMethod}
            </p>

            <p>
            Payment Status:
            {order.isPaid
                ? ' ✅ Paid'
                : ' ❌ Not Paid'}
            </p>

            <p>
            Delivery Status:
            {order.isDelivered
                ? ' 🚚 Delivered'
                : ' 📦 Processing'}
            </p>
            <p>
              Date:
              {' '}
              {new Date(
                order.createdAt
              ).toLocaleDateString()}
            </p>

            <div className="mt-4">
              <h3 className="font-semibold">
                Ordered Items:
              </h3>

              {order.orderItems?.map(
                (item) => (
                  <div
                    key={item.product}
                    className="flex justify-between border-b py-2"
                  >
                    <span>
                      {item.name} ×{' '}
                      {item.quantity}
                    </span>

                    <span>
                      ₹
                      {item.price *
                        item.quantity}
                    </span>
                  </div>
                )
              )}
            </div>

          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;