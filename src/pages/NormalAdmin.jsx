

import { useState, useEffect } from "react";
import { Package, LayoutGrid, LogOut, Menu, User as UserIcon } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import ManageProducts from "../components/ManageProducts";
import SeeEditDeleteProduct from "../components/SeeEditDeleteProduct";
import Category from "../components/Category";
import axios from "axios";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const NormalAdmin = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("products");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "" });

  const token = localStorage.getItem("token");

  const api = axios.create({
    baseURL: API_BASE,
    headers: { Authorization: `Bearer ${token}` },
  });

  useEffect(() => {
    if (!Array.isArray(user?.roles) || !user.roles.includes("admin")) {
      toast.error("You are not authorized to access this page!");
      navigate("/"); 
    }
  }, [user, navigate]);

  const fetchProfile = async () => {
    try {
      const { data } = await api.get("/users/me");
      if (data.success) {
        setProfile(data.user);
        setForm({
          name: data.user.name,
          email: data.user.email,
          address: data.user.address || "",
        });
      }
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to fetch profile");
    }
  };

  useEffect(() => {
    if (activeTab === "profile") fetchProfile();
  }, [activeTab]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put(`/users/${profile._id}`, form);
      if (data.success) {
        toast.success("Profile updated successfully!");
        setProfile(data.user);
        setEditing(false);
      }
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      <aside
        className={`fixed z-50 inset-y-0 left-0 bg-white shadow-md w-64 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 md:relative md:translate-x-0`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="text-xl font-bold text-blue-600">Admin</h2>
          <button
            className="md:hidden text-gray-700"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav className="p-4 space-y-4">
          <button
            onClick={() => setActiveTab("products")}
            className={`flex items-center gap-2 w-full p-2 rounded ${
              activeTab === "products"
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            <Package size={20} /> Add Products
          </button>

          <button
            onClick={() => setActiveTab("work-with-products")}
            className={`flex items-center gap-2 w-full p-2 rounded ${
              activeTab === "work-with-products"
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            <Package size={20} /> Edit + Delete Products
          </button>

          <button
            onClick={() => setActiveTab("categories")}
            className={`flex items-center gap-2 w-full p-2 rounded ${
              activeTab === "categories"
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            <LayoutGrid size={20} /> Categories
          </button>

          <button
            onClick={() => setActiveTab("profile")}
            className={`flex items-center gap-2 w-full p-2 rounded ${
              activeTab === "profile"
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            <UserIcon size={20} /> Profile
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-2 w-full p-2 rounded text-red-600 hover:bg-red-100"
          >
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </aside>

      <main className="flex-1 p-6 md:ml-0">
        <button
          className="md:hidden mb-4 p-2 bg-blue-600 text-white rounded"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu />
        </button>

        {activeTab === "products" && <ManageProducts />}
        {activeTab === "work-with-products" && <SeeEditDeleteProduct />}
        {activeTab === "categories" && <Category />}
        {activeTab === "profile" && profile && (
          <div className="bg-white shadow rounded-lg p-6 max-w-2xl">
            <h3 className="text-xl font-semibold mb-4">My Profile</h3>

            {!editing ? (
              <table className="w-full border-collapse">
                <tbody>
                  <tr className="border-b">
                    <td className="p-2 font-medium w-1/3">Name</td>
                    <td className="p-2">{profile.name}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Email</td>
                    <td className="p-2">{profile.email}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Role</td>
                    <td className="p-2">{profile.roles?.[0]}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Address</td>
                    <td className="p-2">{profile.address || "-"}</td>
                  </tr>
                </tbody>
              </table>
            ) : (
              <form onSubmit={handleUpdate} className="space-y-4 mt-4">
                <table className="w-full border-collapse">
                  <tbody>
                    <tr className="border-b">
                      <td className="p-2 font-medium w-1/3">Name</td>
                      <td className="p-2">
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          className="w-full p-2 border rounded"
                        />
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium">Email</td>
                      <td className="p-2">
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          className="w-full p-2 border rounded"
                        />
                      </td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-2 font-medium">Address</td>
                      <td className="p-2">
                        <input
                          type="text"
                          name="address"
                          value={form.address}
                          onChange={handleChange}
                          className="w-full p-2 border rounded"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="mt-4">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-green-600 text-white rounded"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditing(false)}
                    className="ml-2 px-4 py-2 bg-gray-300 text-gray-800 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
              >
                Edit Profile
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default NormalAdmin;
