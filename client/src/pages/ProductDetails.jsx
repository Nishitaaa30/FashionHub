import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { getProductById } from '../services/productService';

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] =
    useState(null);

  const [rating, setRating] =
    useState(5);

  const [comment, setComment] =
    useState('');

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    const data =
      await getProductById(id);

    setProduct(data);
  };

  const submitReview = async () => {
    try {
      const userInfo = JSON.parse(
        localStorage.getItem('user')
      );

      await axios.post(
        `http://localhost:5000/api/products/${id}/reviews`,
        {
          rating,
          comment,
        },
        {
          headers: {
            Authorization: `Bearer ${userInfo.token}`,
          },
        }
      );

      alert(
        'Review added successfully'
      );

      setComment('');
      setRating(5);

      fetchProduct();

    } catch (error) {
      alert(
        error.response?.data
          ?.message ||
          'Failed to add review'
      );
    }
  };

  if (!product) {
    return (
      <h1 className="text-center text-2xl mt-10">
        Loading...
      </h1>
    );
  }

  const imageUrl =
    product.images &&
    product.images.length > 0
      ? `http://localhost:5000${product.images[0]}`
      : 'https://via.placeholder.com/500';

  return (
    <div className="max-w-6xl mx-auto p-10">

      <div className="grid md:grid-cols-2 gap-10">

        <img
          src={imageUrl}
          alt={product.name}
          className="rounded-xl shadow-lg"
        />

        <div>

          <h1 className="text-4xl font-bold">
            {product.name}
          </h1>

          <p className="text-xl text-gray-500 mt-2">
            {product.brand}
          </p>

          <p className="text-pink-500 text-3xl font-bold mt-4">
            ₹ {product.price}
          </p>

          <p className="mt-2 text-yellow-500 font-bold">
            ⭐ {product.ratings?.toFixed(1) || 0}
            {' '}
            ({product.numReviews || 0} Reviews)
          </p>

          <p className="mt-6 text-gray-700">
            {product.description}
          </p>

          <p className="mt-4">
            Category:
            <span className="font-semibold">
              {' '}
              {product.category}
            </span>
          </p>

          <p className="mt-2">
            Stock:
            <span className="font-semibold">
              {' '}
              {product.stock}
            </span>
          </p>

          <button className="bg-pink-500 text-white px-8 py-3 rounded-lg mt-8 hover:bg-pink-600">
            Add To Cart
          </button>

        </div>

      </div>

      {/* Review Form */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-6">
          Write a Review
        </h2>

        <select
          value={rating}
          onChange={(e) =>
            setRating(e.target.value)
          }
          className="border p-3 rounded mb-4 w-full"
        >
          <option value="1">
            1 Star
          </option>
          <option value="2">
            2 Stars
          </option>
          <option value="3">
            3 Stars
          </option>
          <option value="4">
            4 Stars
          </option>
          <option value="5">
            5 Stars
          </option>
        </select>

        <textarea
          value={comment}
          onChange={(e) =>
            setComment(
              e.target.value
            )
          }
          placeholder="Write your review..."
          className="border p-3 rounded w-full mb-4"
        />

        <button
          onClick={submitReview}
          className="bg-green-500 text-white px-6 py-3 rounded"
        >
          Submit Review
        </button>

      </div>

      {/* Reviews List */}

      <div className="mt-16">

        <h2 className="text-3xl font-bold mb-6">
          Customer Reviews
        </h2>

        {product.reviews?.length ===
        0 ? (
          <p>
            No Reviews Yet
          </p>
        ) : (
          product.reviews.map(
            (review) => (
              <div
                key={review._id}
                className="border p-4 rounded mb-4"
              >
                <h3 className="font-bold">
                  {review.name}
                </h3>

                <p>
                  ⭐ {review.rating}
                </p>

                <p>
                  {review.comment}
                </p>
              </div>
            )
          )
        )}

      </div>

    </div>
  );
}

export default ProductDetails;