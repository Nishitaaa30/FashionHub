import { useEffect, useState } from 'react';
import axios from 'axios';

function AdminDashboard() {
  const [stats, setStats] =
    useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      const response = await axios.get(
        'http://localhost:5000/api/orders/dashboard/stats',
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      setStats(response.data);

    } catch (error) {
      console.log(error);
      alert('Failed to load dashboard');
    }
  };

  if (!stats) {
    return (
      <h1 className="text-center mt-10 text-3xl">
        Loading Dashboard...
      </h1>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold">
            Products
          </h2>

          <p className="text-4xl font-bold mt-4 text-blue-500">
            {stats.totalProducts}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold">
            Users
          </h2>

          <p className="text-4xl font-bold mt-4 text-green-500">
            {stats.totalUsers}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold">
            Orders
          </h2>

          <p className="text-4xl font-bold mt-4 text-purple-500">
            {stats.totalOrders}
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold">
            Revenue
          </h2>

          <p className="text-4xl font-bold mt-4 text-pink-500">
            ₹{stats.totalRevenue}
          </p>
        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;