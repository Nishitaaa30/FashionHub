import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  useNavigate,
  useParams,
} from 'react-router-dom';

function AdminEditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] =
    useState('');

  const [brand, setBrand] =
    useState('');

  const [category, setCategory] =
    useState('');

  const [description, setDescription] =
    useState('');

  const [price, setPrice] =
    useState('');

  const [stock, setStock] =
    useState('');

  const [sizes, setSizes] =
    useState('');

  const [imageUrl, setImageUrl] =
    useState('');

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const response =
        await axios.get(
          `http://localhost:5000/api/products/${id}`
        );

      const product =
        response.data;

      setName(product.name);
      setBrand(product.brand);
      setCategory(product.category);
      setDescription(
        product.description
      );
      setPrice(product.price);
      setStock(product.stock);
      setSizes(
        product.sizes?.join(', ')
      );
      setImageUrl(
        product.images?.[0] || ''
      );

    } catch (error) {
      console.log(error);
    }
  };

  const updateProduct = async (e) => {
    e.preventDefault();

    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      await axios.put(
        `http://localhost:5000/api/products/${id}`,
        {
          name,
          brand,
          category,
          description,
          price,
          stock,
          sizes: sizes
            .split(',')
            .map((size) =>
              size.trim()
            ),
          images: [imageUrl],
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      alert(
        'Product Updated Successfully'
      );

      navigate('/admin/products');

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data
          ?.message ||
          'Failed to update product'
      );
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Edit Product
      </h1>

      <form
        onSubmit={updateProduct}
        className="space-y-4"
      >

        <input
          type="text"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          value={brand}
          onChange={(e) =>
            setBrand(e.target.value)
          }
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
          className="border p-3 w-full rounded"
        />

        <textarea
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="border p-3 w-full rounded"
        />

        <input
          type="number"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
          className="border p-3 w-full rounded"
        />

        <input
          type="number"
          value={stock}
          onChange={(e) =>
            setStock(e.target.value)
          }
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          value={sizes}
          onChange={(e) =>
            setSizes(e.target.value)
          }
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          value={imageUrl}
          onChange={(e) =>
            setImageUrl(
              e.target.value
            )
          }
          className="border p-3 w-full rounded"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white px-6 py-3 rounded"
        >
          Update Product
        </button>

      </form>

    </div>
  );
}

export default AdminEditProduct;