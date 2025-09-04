import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; 
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/products`);
        if (data.success) {
          setProducts(data.products);
        }
      } catch (err) {
        console.error("Failed to fetch products", err);
      }
    };
    fetchProducts();
  }, []);

  const categories = Array.from(
    new Set(products.map((product) => product.category?.name))
  ).filter(Boolean);

  const filteredProducts = categoryFilter
    ? products.filter((p) => p.category?.name === categoryFilter)
    : products;

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="p-6">
      <h2
        className="text-2xl font-bold mb-6 text-center"
        style={{ fontFamily: "'Story Script', cursive" }}
      >
        Our Products
      </h2>

      <div className="mb-6 text-center">
        <select
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setCurrentPage(1); 
          }}
          className="border border-gray-300 rounded-md p-2"
          style={{ fontFamily: "'Story Script', cursive" }}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {paginatedProducts.length > 0 ? (
          paginatedProducts.map((product) => (
            <div
              key={product._id}
              className="bg-white border-[1px] border-blue-950 shadow-md rounded-lg overflow-hidden hover:shadow-lg transition duration-300"
            >
              <img
                src={
                  product.images && product.images.length > 0
                    ? product.images[0]
                    : "https://via.placeholder.com/300"
                }
                alt={product.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-4 flex flex-col justify-between h-40">
                <div>
                  <h3
                    className="text-lg font-semibold mb-2"
                    style={{ fontFamily: "'Story Script', cursive" }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-gray-600 font-medium"
                    style={{ fontFamily: "'Story Script', cursive" }}
                  >
                    ${product.price}
                  </p>
                </div>

                <button
                  onClick={() => navigate(`/products/${product._id}`)}
                  className="mt-3 border-2 font-bold border-blue-900 text-black px-4 py-2 rounded-lg hover:bg-blue-950 transition hover:text-white"
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  View Details
                </button>
              </div>
            </div>
          ))
        ) : (
          <p
            className="col-span-full text-center text-gray-500"
            style={{ fontFamily: "'Story Script', cursive" }}
          >
            No products found in this category.
          </p>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 mt-6">
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => {
            const pageNum = i + 1;
            return (
              <button
                key={pageNum}
                onClick={() => goToPage(pageNum)}
                className={`px-3 py-1 border rounded ${
                  currentPage === pageNum
                    ? "bg-blue-900 text-white"
                    : "hover:bg-blue-200"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
