import axios from 'axios';

const API = 'http://localhost:5000/api/products';

// Get all products
export const getProducts = async () => {
  const response = await axios.get(API);
  return response.data;
};

// Get single product
export const getProductById = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};