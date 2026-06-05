import { useEffect, useState } from 'react';
import axios from 'axios';

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      const response = await axios.get(
        'http://localhost:5000/api/orders',
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setOrders(response.data.orders || []);
    } catch (error) {
      console.log(error);
      alert('Failed to fetch orders');
    }
  };

  const markPaid = async (id) => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      await axios.put(
        `http://localhost:5000/api/orders/${id}/pay`,
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
      alert('Failed to update payment status');
    }
  };

  const markDelivered = async (id) => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      await axios.put(
        `http://localhost:5000/api/orders/${id}/deliver`,
        {},
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
      alert('Failed to update delivery status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        Admin Orders
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border border-gray-300">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Order ID</th>
              <th className="border p-3">Customer</th>
              <th className="border p-3">Email</th>
              <th className="border p-3">Total</th>
              <th className="border p-3">Paid</th>
              <th className="border p-3">Delivered</th>
              <th className="border p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="border p-3">
                  {order._id}
                </td>

                <td className="border p-3">
                  {order.user?.name}
                </td>

                <td className="border p-3">
                  {order.user?.email}
                </td>

                <td className="border p-3">
                  ₹{order.totalPrice}
                </td>

                <td className="border p-3">
                  {order.isPaid
                    ? '✅ Paid'
                    : '❌ Not Paid'}
                </td>

                <td className="border p-3">
                  {order.isDelivered
                    ? '🚚 Delivered'
                    : '📦 Processing'}
                </td>

                <td className="border p-3">
                  {!order.isPaid && (
                    <button
                      onClick={() =>
                        markPaid(order._id)
                      }
                      className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                    >
                      Mark Paid
                    </button>
                  )}

                  {!order.isDelivered && (
                    <button
                      onClick={() =>
                        markDelivered(order._id)
                      }
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Deliver
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="text-center p-5"
                >
                  No Orders Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminOrders;