import axios from 'axios';

const API =
  'http://localhost:5000/api/orders';

export const createOrder =
  async (
    orderData,
    token
  ) => {
    const response =
      await axios.post(
        API,
        orderData,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };

export const getMyOrders =
  async (token) => {
    const response =
      await axios.get(
        `${API}/myorders`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

    return response.data;
  };