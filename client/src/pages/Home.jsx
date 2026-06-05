import {
  useEffect,
  useState,
  useContext,
} from 'react';

import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { SearchContext } from '../context/SearchContext';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] =
    useState('All');

  const { searchTerm } =
    useContext(SearchContext);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();

      console.log('API Response:', data);
      console.log(
        'Products Received:',
        data.products.length
      );

      setProducts(data.products);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    'All',
    ...new Set(
      products.map(
        (product) => product.category
      )
    ),
  ];

  const filteredProducts =
    products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase()
          );

      const matchesCategory =
        selectedCategory === 'All'
          ? true
          : product.category ===
            selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });

  console.log(
    'Products State:',
    products.length
  );

  console.log(
    'Filtered Products:',
    filteredProducts.length
  );

  if (loading) {
    return (
      <h1 className="text-center text-3xl mt-10">
        Loading...
      </h1>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">
        Trending Fashion
      </h1>

      <div className="flex gap-3 mb-8 flex-wrap">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() =>
              setSelectedCategory(
                category
              )
            }
            className={`px-4 py-2 rounded border ${
              selectedCategory ===
              category
                ? 'bg-pink-500 text-white'
                : 'bg-white'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      

      {filteredProducts.length === 0 ? (
        <h2 className="text-xl text-gray-500">
          No products found.
        </h2>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map(
            (product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            )
          )}
        </div>
      )}
    </div>
  );
}

export default Home;