import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const Cart = ({ token, refreshFlag }) => {
  const [cart, setCart] = useState(null);

  const fetchCart = async () => {
    if (!token) return;
    try {
      const { data } = await axios.get(`${API_BASE}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) setCart(data.cart);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [refreshFlag]);

  const handleUpdateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    try {
      const { data } = await axios.put(
        `${API_BASE}/cart/${productId}`,
        { quantity },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (data.success) fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemoveItem = async (productId) => {
    try {
      const { data } = await axios.delete(`${API_BASE}/cart/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleClearCart = async () => {
    try {
      const { data } = await axios.delete(`${API_BASE}/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (data.success) fetchCart();
    } catch (err) {
      console.error(err);
    }
  };

  if (!cart || !cart.items)
    return (
      <p
        className="text-center text-4xl animate-pulse"
        style={{ fontFamily: "'Story Script', cursive" }}
      >
        Cart is empty
      </p>
    );

  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div
      className="p-4 bg-white shadow-lg rounded-lg w-full"
      style={{ fontFamily: "'Story Script', cursive" }}
    >
      <h3 className="text-xl font-bold mb-4">Your Cart</h3>
      {cart.items.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.items.map((item) => (
              <li
                key={item.product._id}
                className="flex items-center justify-between mb-4"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={
                      item.product.images[0] || "https://via.placeholder.com/50"
                    }
                    alt={item.product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                  <div>
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-sm text-gray-500">
                      ${item.product.price} x {item.quantity}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      handleUpdateQuantity(
                        item.product._id,
                        Number(e.target.value)
                      )
                    }
                    className="border-2 border-blue-950 p-1 w-16 text-center rounded"
                  />
                  <button
                    onClick={() => handleRemoveItem(item.product._id)}
                    className="border-2 border-blue-950 text-black px-2 py-1 rounded hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t pt-4">
            <p className="text-lg font-semibold">Total: ${totalPrice}</p>
            <button
              onClick={handleClearCart}
              className="mt-2 bg-blue-950 text-white px-4 py-2 rounded hover:bg-gray-700 transition"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
