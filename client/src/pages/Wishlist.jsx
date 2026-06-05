import { useContext } from 'react';

import { WishlistContext } from '../context/WishlistContext';

function Wishlist() {
  const {
    wishlistItems,
    removeFromWishlist,
  } = useContext(
    WishlistContext
  );

  return (
    <div className="max-w-6xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">
        Wishlist
      </h1>

      {wishlistItems.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        wishlistItems.map((item) => (
          <div
            key={item._id}
            className="border p-4 rounded mb-4 flex justify-between"
          >
            <div>
              <h2>{item.name}</h2>

              <p>
                ₹ {item.price}
              </p>
            </div>

            <button
              onClick={() =>
                removeFromWishlist(
                  item._id
                )
              }
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Wishlist;