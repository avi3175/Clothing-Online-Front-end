import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  // Helper to get proper photo URL
  // const getPhotoUrl = (photo) => {
  //   if (!photo) return null;
  //   return `https://ecommerce-backend-green-six.vercel.app/${photo.replace(/\\/g, "/")}`;
  // };

  const getPhotoUrl = (photo) => {
    if (!photo) return null;
    return photo; // Cloudinary URL is already full URL
  };

  // Determine dashboard link based on roles
  const dashboardLink = () => {
    if (!user?.roles) return "/";
    if (user.roles.includes("super-admin")) return "/SuperadminDashboard";
    if (user.roles.includes("admin")) return "/NormalAdmin";
    if (user.roles.includes("user")) return "/NormalUserDashboard";
    return "/";
  };

  const dashboardLabel = () => {
    if (!user?.roles) return "Dashboard";
    if (user.roles.includes("super-admin")) return "SuperAdmin";
    if (user.roles.includes("admin")) return "Admin";
    if (user.roles.includes("user")) return "My Dashboard";
    return "Dashboard";
  };
  console.log("User photo path:", user?.photo);

  return (
    <nav className="bg-black shadow-md fixed top-0 left-0 right-0 z-50 border-1 border-blue-900 ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-blue-600 font-story"
            style={{ fontFamily: "'Story Script', cursive" }}
          >
            Clothing Store
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link
              to="/"
              className="hover:text-blue-600 text-blue-600 text-xl"
              style={{ fontFamily: "'Story Script', cursive" }}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="hover:text-blue-600 text-blue-600 text-xl"
              style={{ fontFamily: "'Story Script', cursive" }}
            >
              Products
            </Link>

            {!user ? (
              <>
                <Link
                  to="/login"
                  className="hover:text-blue-600 text-blue-600 text-xl "
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="hover:text-blue-600 text-blue-600 text-xl"
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to={dashboardLink()}
                  className="flex items-center gap-2 hover:text-blue-600"
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  {user.photo ? (
                    <img
                      src={getPhotoUrl(user.photo)}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  ) : (
                    <span className="font-bold text-blue-600  ">
                      {dashboardLabel()}
                    </span>
                  )}
                </Link>
                <button
                  onClick={logout}
                  className="text-blue-600 text-xl hover:text-blue-950 font"
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 text-blue-600 text-xl ">
          <div className="px-4 py-3 space-y-2">
            <Link
              to="/"
              className="block hover:text-blue-600 text-blue-600 text-xl "
              style={{ fontFamily: "'Story Script', cursive" }}
            >
              Home
            </Link>
            <Link
              to="/products"
              className="block hover:text-blue-600 text-blue-600 text-xl "
              style={{ fontFamily: "'Story Script', cursive" }}
            >
              Products
            </Link>

            {!user ? (
              <>
                <Link
                  to="/login"
                  className="block hover:text-blue-600 text-blue-600 text-xl "
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block hover:text-blue-600 text-blue-600 text-xl "
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  to={dashboardLink()}
                  className="flex items-center gap-2 hover:text-blue-600"
                >
                  {user.photo ? (
                    <img
                      src={getPhotoUrl(user.photo)}
                      alt={user.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <span className="font-medium">{dashboardLabel()}</span>
                  )}
                </Link>
                <button
                  onClick={logout}
                  className="text-blue-600 text-xl hover:text-blue-950 text-left"
                  style={{ fontFamily: "'Story Script', cursive" }}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
