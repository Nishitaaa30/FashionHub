import { Link } from 'react-router-dom';
import { useContext } from 'react';

import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { WishlistContext } from '../context/WishlistContext';
import { SearchContext } from '../context/SearchContext';

function Navbar() {
  const { cartItems } = useContext(CartContext);

  const { wishlistItems } =
    useContext(WishlistContext);

  const { user, logout } =
    useContext(AuthContext);

  const {
    searchTerm,
    setSearchTerm,
  } = useContext(SearchContext);

  return (
    <nav className="flex justify-between items-center px-8 py-4 shadow-md">

      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-pink-500"
      >
        FashionHub
      </Link>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
        className="border px-4 py-2 rounded-lg w-80"
      />

      {/* Navigation */}
      <div className="flex gap-6 items-center">

        <Link to="/">
          Home
        </Link>

        <Link to="/cart">
          Cart ({cartItems.length})
        </Link>

        <Link to="/wishlist">
          Wishlist ({wishlistItems.length})
        </Link>

        {user ? (
          <>
            <span className="font-medium">
              {user.name}
            </span>

            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              Login
            </Link>

            <Link to="/register">
              Register
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;