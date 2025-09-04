import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const api = axios.create({
    baseURL: API_BASE,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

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
    fetchCategories();
  }, []);

  // Add new product row
  const handleAddNew = () => {
    setProducts([
      ...products,
      {
        name: "",
        price: "",
        description: "",
        category: "",
        images: [],
        stock: "", // ✅ initialize stock field
      },
    ]);
  };

  // Save new product
  const handleSaveNew = async (idx) => {
    const newProduct = products[idx];
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      toast.error("Name, Price, and Category are required!");
      return;
    }

    try {
      const payload = {
        name: newProduct.name,
        price: Number(newProduct.price),
        description: newProduct.description,
        category: newProduct.category,
        images: newProduct.images[0] || "",
        stock: Number(newProduct.stock) || 0, // ✅ stock included
        trending: newProduct.trending || false,
        featured: newProduct.featured || false,
      };

      await api.post("/products", payload);
      toast.success("Product created!");
      setProducts(products.filter((_, i) => i !== idx)); // remove form row
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to create product!");
    }
  };

  // Controlled input change
  const handleChange = (idx, field, value) => {
    const updated = [...products];
    if (field === "images") {
      updated[idx][field] = value.split(",").map((img) => img.trim());
    } else {
      updated[idx][field] = value;
    }
    setProducts(updated);
  };

  return (
    <div className="p-4"   style={{ fontFamily: "'Story Script', cursive" }} >
      <h2 className="text-xl font-bold mb-4">Add Products</h2>

      <button
        onClick={handleAddNew}
        className="border-2 border-blue-950 text-blue-700 text-2xl px-4 py-2 rounded mb-4"
      >
        Click here to Add Product
      </button>

      {products.map((product, idx) => (
        <div key={idx} className="border-2 border-blue-950 p-4 mb-4 rounded grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Name"
            value={product.name}
            onChange={(e) => handleChange(idx, "name", e.target.value)}
            className="border-2 border-blue-950 p-2 w-full"
          />
          <input
            type="number"
            placeholder="Price"
            value={product.price}
            onChange={(e) => handleChange(idx, "price", e.target.value)}
            className="border-2 border-blue-950 p-2 w-full"
          />
          <input
            type="number"
            placeholder="Stock"
            value={product.stock}
            onChange={(e) => handleChange(idx, "stock", e.target.value)}
            className="border-2 border-blue-950 p-2 w-full"
          />
          <input
            type="text"
            placeholder="Description"
            value={product.description}
            onChange={(e) => handleChange(idx, "description", e.target.value)}
            className="border-2 border-blue-950 p-2 w-full"
          />
          <select
            value={product.category}
            onChange={(e) => handleChange(idx, "category", e.target.value)}
            className="border-2 border-blue-950 p-2 w-full"
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Images (comma separated)"
            value={product.images.join(", ")}
            onChange={(e) => handleChange(idx, "images", e.target.value)}
            className="border-2 border-blue-950 p-2 w-full"
          />

          <div className="col-span-1 md:col-span-2 flex justify-end">
            <button
              onClick={() => handleSaveNew(idx)}
              className="border-2 border-blue-950 text-blue-700  px-4 py-2 rounded"
            >
              Save Product
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ManageProducts;
