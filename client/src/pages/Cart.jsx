import { useContext } from 'react';
import { Link } from 'react-router-dom';

import { CartContext } from '../context/CartContext';

function Cart() {
  const {
    cartItems,
    increaseQty,
    decreaseQty,
    removeItem,
  } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) =>
      sum +
      item.product.price *
      item.quantity,
    0
  );

  return (
    <div className="max-w-6xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.product._id}
              className="flex items-center gap-6 border p-4 rounded-lg mb-4"
            >
              <img
                src={`http://localhost:5000${item.product.images?.[0]}`}
                alt={item.product.name}
                className="w-24 h-24 object-cover rounded"
              />

              <div className="flex-1">
                <h2 className="font-bold">
                  {item.product.name}
                </h2>

                <p>
                  ₹ {item.product.price}
                </p>
              </div>

              <div className="flex gap-3 items-center">
                <button
                  onClick={() =>
                    decreaseQty(
                      item.product._id
                    )
                  }
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQty(
                      item.product._id
                    )
                  }
                  className="bg-gray-200 px-3 py-1 rounded"
                >
                  +
                </button>
              </div>

              <button
                onClick={() =>
                  removeItem(
                    item.product._id
                  )
                }
                className="bg-red-500 text-white px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          <div className="mt-8 text-right">
            <h2 className="text-3xl font-bold">
              Total: ₹ {total}
            </h2>

            <Link to="/checkout">
              <button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg mt-4">
                Proceed To Checkout
              </button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;