import { useState, useEffect } from "react";
import { Users, Package, LayoutGrid, LogOut, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

import ManageProducts from "../components/ManageProducts";
import SeeEditDeleteProduct from "../components/SeeEditDeleteProduct";
import Category from "../components/Category";
import User from "../components/User"; // <-- import User component

const SuperadminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("users");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Protect page: only super-admin
  useEffect(() => {
    if (!Array.isArray(user?.roles) || !user.roles.includes("super-admin")) {
      toast.error("You are not authorized to access this page!");
      navigate("/"); // redirect to homepage
    }
  }, [user, navigate]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`fixed z-50 inset-y-0 left-0 bg-white shadow-md w-64 transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 md:relative md:translate-x-0`}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="text-xl font-bold text-blue-600">SuperAdmin</h2>
          <button
            className="md:hidden text-gray-700"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>
        <nav className="p-4 space-y-4">
          <button
            onClick={() => setActiveTab("users")}
            className={`flex items-center gap-2 w-full p-2 rounded ${
              activeTab === "users"
                ? "bg-blue-100 text-blue-600"
                : "hover:bg-gray-100"
            }`}
          >
            <Users size={20} /> Users
          </button>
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
            onClick={logout}
            className="flex items-center gap-2 w-full p-2 rounded text-red-600 hover:bg-red-100"
          >
            <LogOut size={20} /> Logout
          </button>
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 p-6 md:ml-0">
        <button
          className="md:hidden mb-4 p-2 bg-blue-600 text-white rounded"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu />
        </button>

        {/* USERS TAB */}
        {activeTab === "users" && <User />}

        {/* ADD PRODUCTS TAB */}
        {activeTab === "products" && <ManageProducts />}

        {/* EDIT + DELETE PRODUCTS TAB */}
        {activeTab === "work-with-products" && <SeeEditDeleteProduct />}

        {/* CATEGORIES TAB */}
        {activeTab === "categories" && <Category />}
      </main>
    </div>
  );
};

export default SuperadminDashboard;
