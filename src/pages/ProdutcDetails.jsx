import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import Cart from "../components/Cart";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [refreshCartFlag, setRefreshCartFlag] = useState(false);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/products/${id}`);
        if (data.success) setProduct(data.product);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load product details!");
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!token) {
      toast.error("You must be logged in to add items to the cart!");
      return;
    }

    try {
      const { data } = await axios.post(
        `${API_BASE}/cart`,
        { productId: product._id, quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) {
        toast.success("Product added to cart!");
        setRefreshCartFlag(!refreshCartFlag); 
      }
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to add to cart!");
    }
  };

  if (!product)
    return <p className="text-center mt-10">Loading product details...</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
      
      <div
        className="bg-white shadow-lg rounded-lg overflow-hidden"
        style={{ fontFamily: "'Story Script', cursive" }}
      >
        <img
          src={product.images[0] || "https://via.placeholder.com/500"}
          alt={product.name}
          className="w-full h-80 object-cover"
        />
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-xl font-semibold text-green-600 mb-2">
            ${product.price}
          </p>
          <p className="text-sm text-gray-500 mb-2">
            Category: {product.category?.name}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Stock: {product.stock > 0 ? product.stock : "Out of stock"}
          </p>

          <div className="flex items-center mb-4">
            <label className="mr-2 font-medium">Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.stock}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="border p-2 w-20 rounded"
            />
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            style={{ fontFamily: "'Story Script', cursive" }}
            className={`mt-2 bg-blue-950 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition ${
              product.stock === 0 ? "opacity-50 cursor-not-allowed" : ""
            }`
           
          }
          >
            Add to Cart
          </button>
        </div>
      </div>

      
      <Cart token={token} refreshFlag={refreshCartFlag} />
    </div>
  );
};

export default ProductDetails;
