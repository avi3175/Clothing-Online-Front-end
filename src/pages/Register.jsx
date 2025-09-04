
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";


const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    roles: [], 
    address: "",
    photo: null,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    if (e.target.name === "photo") {
      setFormData({ ...formData, photo: e.target.files[0] });
    } else if (e.target.name === "roles") {
      const options = Array.from(e.target.selectedOptions, (option) => option.value);
      setFormData({ ...formData, roles: options });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const dashboardLink = (roles = []) => {
    if (roles.includes("super-admin")) return "/SuperadminDashboard";
    if (roles.includes("admin")) return "/NormalAdmin";
    if (roles.includes("user")) return "/NormalUserDashboard";
    return "/";
    };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("email", formData.email);
      fd.append("password", formData.password);
      fd.append("address", formData.address);
      if (formData.roles.length > 0) {
        formData.roles.forEach((role) => fd.append("roles[]", role));
      }
      if (formData.photo) {
        fd.append("photo", formData.photo);
      }

      // Register
      const res = await fetch(`${API_BASE}/users/register`, {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Registration failed");

      let token = data.token;
      let registeredUser = data.user;

      if (!token || !registeredUser) {
        const loginRes = await fetch(`${API_BASE}/users/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });
        const loginData = await loginRes.json();
        if (!loginRes.ok) throw new Error(loginData.message || "Auto-login failed");
        token = loginData.token;
        registeredUser = loginData.user;
      }

      if (token) localStorage.setItem("token", token);
      login(
        {
          _id: registeredUser._id,
          name: registeredUser.name,
          email: registeredUser.email,
          photo: registeredUser.photo,
          roles: registeredUser.roles || [],
          address: registeredUser.address || "",
        },
        token 
      );

      navigate(dashboardLink(registeredUser.roles || []));
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen  px-4 mt-10"
      style={{ fontFamily: "'Story Script', cursive" }}
    >
      <div className="w-full max-w-md border-2 border-blue-950 shadow-lg  p-6">
        <h2 className="text-2xl font-bold text-center text-blue-950 mb-6">
          Create Account
        </h2>

        {error && (
          <p className="text-red-500 text-sm text-center mb-4">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium mb-1 text-blue-950">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className="w-full px-3 py-2 border  focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1 text-blue-950">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className="w-full px-3 py-2 border  focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1 text-blue-950">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength="6"
              placeholder="********"
              className="w-full px-3 py-2 border  focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium mb-1 text-blue-950">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              placeholder="********"
              className="w-full px-3 py-2 border  focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium mb-1 text-blue-950">Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="456 Park Ave"
              className="w-full px-3 py-2 border  focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Roles */}
          <div>
            <label className="block text-sm font-medium mb-1 text-blue-950">Roles</label>
            <select
              name="roles"
              multiple
              value={formData.roles}
              onChange={handleChange}
              className="w-full px-3 py-2 border  focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="user">User</option>
              {/* <option value="admin">Admin</option> */}
            </select>
            <p className="text-xs text-gray-500 mt-1">
              Hold Ctrl (Windows) or Cmd (Mac) to select multiple roles.
            </p>
          </div>

          {/* Photo */}
          <div>
            <label className="block text-sm font-medium mb-1 text-blue-950">Profile Photo (optional)</label>
            <input
              type="file"
              name="photo"
              accept="image/*"
              onChange={handleChange}
              className="w-full text-sm border rounded-lg p-2 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 px-4 border-2 border-blue-950 text-blue-950 rounded-lg hover:bg-blue-700 hover:text-white transition disabled:opacity-50"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-sm text-center mt-4 text-blue-950">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;










