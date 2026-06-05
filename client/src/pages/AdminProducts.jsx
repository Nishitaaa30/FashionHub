import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/products'
      );

      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      if (
        !window.confirm(
          'Delete this product?'
        )
      ) {
        return;
      }

      await axios.delete(
        `http://localhost:5000/api/products/${id}`,
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      fetchProducts();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          'Failed to delete product'
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">

      <div className="flex justify-between items-center mb-8">

        <h1 className="text-4xl font-bold">
          Admin Products
        </h1>

        <Link
          to="/admin/products/create"
          className="bg-green-500 text-white px-5 py-2 rounded hover:bg-green-600"
        >
          Add Product
        </Link>

      </div>

      <table className="w-full border">

        <thead>
          <tr>

            <th className="border p-3">
              Product
            </th>

            <th className="border p-3">
              Price
            </th>

            <th className="border p-3">
              Stock
            </th>

            <th className="border p-3">
              Actions
            </th>

          </tr>
        </thead>

        <tbody>

          {products.map((product) => (
            <tr key={product._id}>

              <td className="border p-3">
                {product.name}
              </td>

              <td className="border p-3">
                ₹{product.price}
              </td>

              <td className="border p-3">
                {product.stock}
              </td>

              <td className="border p-3 flex gap-2">

                <Link
                  to={`/admin/products/edit/${product._id}`}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() =>
                    deleteProduct(
                      product._id
                    )
                  }
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

          {products.length === 0 && (
            <tr>
              <td
                colSpan="4"
                className="text-center p-5"
              >
                No Products Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default AdminProducts;