import {
  createContext,
  useState,
  useEffect,
} from 'react';

import axios from 'axios';

export const CartContext =
  createContext();

export const CartProvider = ({
  children,
}) => {
  const [cartItems, setCartItems] =
    useState([]);

  const userInfo = JSON.parse(
    localStorage.getItem('user')
  );

  const headers = {
    Authorization: `Bearer ${userInfo?.token}`,
  };

  useEffect(() => {
    if (userInfo) {
      fetchCart();
    }
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5000/api/cart',
        { headers }
      );

      setCartItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToCart = async (product) => {
    try {
      await axios.post(
        'http://localhost:5000/api/cart',
        {
          productId: product._id,
          quantity: 1,
        },
        { headers }
      );

      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  const increaseQty = async (id) => {
    const item = cartItems.find(
      (i) => i.product._id === id
    );

    await axios.put(
      `http://localhost:5000/api/cart/${id}`,
      {
        quantity:
          item.quantity + 1,
      },
      { headers }
    );

    fetchCart();
  };

  const decreaseQty = async (id) => {
    const item = cartItems.find(
      (i) => i.product._id === id
    );

    if (item.quantity === 1) {
      removeItem(id);
      return;
    }

    await axios.put(
      `http://localhost:5000/api/cart/${id}`,
      {
        quantity:
          item.quantity - 1,
      },
      { headers }
    );

    fetchCart();
  };

  const removeItem = async (id) => {
    await axios.delete(
      `http://localhost:5000/api/cart/${id}`,
      { headers }
    );

    fetchCart();
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};