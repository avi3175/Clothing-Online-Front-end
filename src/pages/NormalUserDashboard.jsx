
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Cart from "../components/Cart";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const NormalUserDashboard = () => {
  const { user, setUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ name: "", address: "" });
  const [refreshFlag, setRefreshFlag] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const api = axios.create({
    baseURL: API_BASE,
    headers: { Authorization: `Bearer ${token}` },
  });

  const refetchUser = async () => {
    if (!token) return;
    try {
      const { data } = await api.get("/users/me");
      if (data.success) {
        setUser(data.user); 
        if (!editing) { 
          setFormData({
            name: data.user.name || "",
            address: data.user.address || "",
          });
        }
      }
    } catch (err) {
      console.error(err.response || err);
      toast.error("Failed to fetch latest user info");
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  useEffect(() => {
    if (user && !editing) {
      setFormData({
        name: user.name || "",
        address: user.address || "",
      });
    }
  }, [user, editing]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    try {
      const { data } = await api.put(`/users/${user._id}`, formData);
      if (data.success) {
        toast.success("Profile updated!");
        setEditing(false);
        await refetchUser(); 
      }
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Update failed");
    }
  };

  const triggerCartRefresh = () => setRefreshFlag((prev) => !prev);

  if (!user) return null; 

  return (
    <div className="max-w-7xl mx-auto p-6 mt-16" style={{ fontFamily: "'Story Script', cursive" }}>
      <h2 className="text-2xl font-bold mb-6">Welcome, {user?.name}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 bg-white shadow rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Personal Info</h3>

          {editing ? (
            <>
              <div className="mb-3">
                <label className="block text-sm font-medium">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-1 w-full border rounded px-3 py-2"
                />
              </div>
              <div className="mb-3">
                <label className="block text-sm font-medium">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="mt-1 w-full border rounded px-3 py-2"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleUpdate}
                  className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="bg-gray-300 text-black px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </>
          ) : (
            <>
              <p><span className="font-medium">Name:</span> {user?.name}</p>
              <p><span className="font-medium">Email:</span> {user?.email}</p>
              <p><span className="font-medium">Role:</span> {user?.roles?.[0]}</p>
              <p><span className="font-medium">Address:</span> {user?.address || "-"}</p>
              <button
                onClick={() => setEditing(true)}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
              >
                Edit Info
              </button>
            </>
          )}
        </div>

        <div className="md:col-span-2">
          <Cart token={token} refreshFlag={refreshFlag} />
        </div>
      </div>
    </div>
  );
};

export default NormalUserDashboard;
