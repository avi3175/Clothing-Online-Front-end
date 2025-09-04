import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";
const PRODUCTS_PER_PAGE = 20;

const SeeEditDeleteProduct = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState("");

  const api = axios.create({
    baseURL: API_BASE,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/products");
      setProducts(data.products || []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch products!");
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const { data } = await api.get("/categories");
      setCategories(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch categories!");
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  // Handle input changes
  const handleChange = (idx, field, value) => {
    const updated = [...products];
    if (field === "images") {
      updated[idx][field] = value.split(",").map((img) => img.trim());
    } else if (field === "category") {
      updated[idx].category = categories.find((c) => c._id === value) || {};
    } else {
      updated[idx][field] = value;
    }
    setProducts(updated);
  };

  // Update product
  const handleUpdate = async (product) => {
    if (!product.name || !product.price || !product.category?._id) {
      return toast.error("Name, Price, and Category are required!");
    }

    try {
      const payload = {
        name: product.name,
        price: Number(product.price),
        description: product.description,
        category: product.category._id,
        image: product.images?.[0] || "",
        stock: Number(product.stock) || 0,
        trending: product.trending || false,
        featured: product.featured || false,
      };

      await api.put(`/products/${product._id}`, payload);
      toast.success("Product updated!");
      fetchProducts();
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to update product!");
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
      toast.success("Product deleted!");
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to delete product!");
    }
  };

  // ===================== Filtering & Pagination =====================
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category?._id === selectedCategory)
    : products;

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIdx = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIdx, startIdx + PRODUCTS_PER_PAGE);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="p-4"  style={{ fontFamily: "'Story Script', cursive" }}>
      <h2 className="text-xl font-bold mb-4">All Products</h2>

      {/* Category Filter */}
      <div className="mb-4 flex gap-2 items-center">
        <label className="font-semibold">Filter by Category:</label>
        <select
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCurrentPage(1); // Reset page when changing category
          }}
          className="border p-2 rounded"
        >
          <option value="">All Categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <table className="w-full border border-blue-950">
            <thead>
              <tr className="bg-gray-100 border border-blue-950 ">
                <th className="border p-2">Name</th>
                <th className="border p-2">Price</th>
                <th className="border p-2">Description</th>
                <th className="border p-2">Category</th>
                <th className="border p-2">Images</th>
                <th className="border p-2">Trending</th>
                <th className="border p-2">Featured</th>
                <th className="border p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentProducts.map((product, idx) => (
                <tr key={product._id}>
                  <td className="border border-blue-950 p-2">
                    <input
                      type="text"
                      value={product.name}
                      onChange={(e) => handleChange(startIdx + idx, "name", e.target.value)}
                      className="border p-1 w-full"
                    />
                  </td>
                  <td className="border border-blue-950 p-2">
                    <input
                      type="number"
                      value={product.price}
                      onChange={(e) => handleChange(startIdx + idx, "price", e.target.value)}
                      className="border p-1 w-full"
                    />
                  </td>
                  <td className="border border-blue-950 p-2">
                    <input
                      type="text"
                      value={product.description || ""}
                      onChange={(e) => handleChange(startIdx + idx, "description", e.target.value)}
                      className="border p-1 w-full"
                    />
                  </td>
                  <td className="border border-blue-950 p-2">
                    <select
                      value={product.category?._id || ""}
                      onChange={(e) => handleChange(startIdx + idx, "category", e.target.value)}
                      className="border p-1 w-full"
                    >
                      <option value="">Select</option>
                      {categories.map((c) => (
                        <option key={c._id} value={c._id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="border border-blue-950 p-2">
                    <input
                      type="text"
                      value={product.images?.join(", ") || ""}
                      onChange={(e) => handleChange(startIdx + idx, "images", e.target.value)}
                      className="border p-1 w-full"
                    />
                  </td>
                  <td className="border border-blue-950 p-2 text-center">
                    <input
                      type="checkbox"
                      checked={product.trending || false}
                      onChange={(e) => handleChange(startIdx + idx, "trending", e.target.checked)}
                    />
                  </td>
                  <td className="border border-blue-950 p-2 text-center">
                    <input
                      type="checkbox"
                      checked={product.featured || false}
                      onChange={(e) => handleChange(startIdx + idx, "featured", e.target.checked)}
                    />
                  </td>
                  <td className="border border-blue-950 p-2 flex gap-1 justify-between items-center">
                    <button
                      onClick={() => handleUpdate(product)}
                      className="border border-blue-950 text-blue-700 px-2 py-1 rounded"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(product._id)}
                      className="border border-blue-950 text-red-950 px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-4 gap-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Prev
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToPage(i + 1)}
                  className={`px-3 py-1 border rounded ${
                    currentPage === i + 1 ? "bg-blue-500 text-white" : ""
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 border rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default SeeEditDeleteProduct;
