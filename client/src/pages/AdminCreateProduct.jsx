import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AdminCreateProduct() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] =
    useState('');
  const [description, setDescription] =
    useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [sizes, setSizes] = useState('');
  const [imageUrl, setImageUrl] =
    useState('');

  const createProduct = async (e) => {
    e.preventDefault();

    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      await axios.post(
        'http://localhost:5000/api/products',
        {
          name,
          brand,
          category,
          description,
          price,
          stock,
          sizes: sizes
            .split(',')
            .map((size) => size.trim()),
          images: [imageUrl],
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      alert('Product Created Successfully');

      navigate('/admin/products');

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          'Failed to create product'
      );
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Add Product
      </h1>

      <form
        onSubmit={createProduct}
        className="space-y-4"
      >

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="border p-3 w-full rounded"
          required
        />

        <input
          type="text"
          placeholder="Brand"
          value={brand}
          onChange={(e) =>
            setBrand(e.target.value)
          }
          className="border p-3 w-full rounded"
          required
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="border p-3 w-full rounded"
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="border p-3 w-full rounded"
          required
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
          className="border p-3 w-full rounded"
          required
        />

        <input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) =>
            setStock(e.target.value)
          }
          className="border p-3 w-full rounded"
          required
        />

        <input
          type="text"
          placeholder="Sizes (S,M,L,XL)"
          value={sizes}
          onChange={(e) =>
            setSizes(e.target.value)
          }
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          placeholder="Image URL"
          value={imageUrl}
          onChange={(e) =>
            setImageUrl(e.target.value)
          }
          className="border p-3 w-full rounded"
          required
        />

        <button
          type="submit"
          className="bg-green-500 text-white px-6 py-3 rounded hover:bg-green-600"
        >
          Create Product
        </button>

      </form>

    </div>
  );
}

export default AdminCreateProduct;