import { Link } from 'react-router-dom';
import { useContext } from 'react';

import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const { addToWishlist } =
    useContext(WishlistContext);

  const imageUrl =
    product.images && product.images.length > 0
      ? `http://localhost:5000${product.images[0]}`
      : 'https://via.placeholder.com/300x400?text=No+Image';

  return (
    <Link to={`/product/${product._id}`}>
      <div className="border rounded-xl shadow-md overflow-hidden hover:scale-105 transition duration-300 bg-white">

        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-72 object-cover"
          onError={(e) => {
            e.target.src =
              'https://via.placeholder.com/300x400?text=Image+Not+Found';
          }}
        />

        <div className="p-4">

          <h2 className="text-lg font-semibold">
            {product.name}
          </h2>

          <p className="text-gray-500">
            {product.brand}
          </p>

          <p className="text-pink-500 font-bold text-xl mt-2">
            ₹ {product.price}
          </p>

          {/* Add To Cart */}

          <button
            className="bg-pink-500 text-white px-4 py-2 rounded-lg mt-4 w-full hover:bg-pink-600"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
          >
            Add To Cart
          </button>

          {/* Wishlist */}

          <button
            className="border border-pink-500 text-pink-500 px-4 py-2 rounded-lg mt-2 w-full hover:bg-pink-50"
            onClick={(e) => {
              e.preventDefault();
              addToWishlist(product);
            }}
          >
            ❤️ Add To Wishlist
          </button>

        </div>

      </div>
    </Link>
  );
}

export default ProductCard;