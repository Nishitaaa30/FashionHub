import {
  createContext,
  useState,
  useEffect,
} from 'react';

import axios from 'axios';

export const WishlistContext =
  createContext();

export const WishlistProvider = ({
  children,
}) => {
  const [wishlistItems, setWishlistItems] =
    useState([]);

  const userInfo = JSON.parse(
    localStorage.getItem('user')
  );

  const headers = {
    Authorization: `Bearer ${userInfo?.token}`,
  };

  useEffect(() => {
    if (userInfo) {
      fetchWishlist();
    }
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5000/api/wishlist',
        { headers }
      );

      setWishlistItems(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addToWishlist = async (
    product
  ) => {
    try {
      await axios.post(
        'http://localhost:5000/api/wishlist',
        {
          productId: product._id,
        },
        { headers }
      );

      fetchWishlist();
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromWishlist =
    async (id) => {
      await axios.delete(
        `http://localhost:5000/api/wishlist/${id}`,
        { headers }
      );

      fetchWishlist();
    };

  const clearWishlist = () => {
    setWishlistItems([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeFromWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};