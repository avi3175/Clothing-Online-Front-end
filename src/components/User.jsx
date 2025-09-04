import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const User = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const loggedInUserRole = localStorage.getItem("role");
  const loggedInUserId = localStorage.getItem("userId");

  const api = axios.create({
    baseURL: API_BASE,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  // Fetch all users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/users");
      const usersWithOriginalRole = data.users.map((u) => ({
        ...u,
        originalRole: u.roles?.[0] || "",
      }));
      setUsers(usersWithOriginalRole);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch users!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Controlled input change
  const handleChange = (idx, field, value) => {
    const updated = [...users];
    updated[idx][field] = value;
    setUsers(updated);
  };

  // Update user
  const handleUpdate = async (user, idx) => {
    if (!user.name || !user.email || !user.roles?.length) {
      toast.error("Name, Email, and Role are required!");
      return;
    }

    try {
      const payload = {
        name: user.name,
        email: user.email,
        roles: user.roles,
      };
      await api.put(`/users/${user._id}`, payload);
      toast.success("User updated!");
      fetchUsers();
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to update user!");
    }
  };

  // Delete user
  const handleDelete = async (user) => {
    if (user.originalRole === "super-admin") {
      toast.error("Super Admin cannot be deleted!");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await api.delete(`/users/${user._id}`);
      setUsers(users.filter((u) => u._id !== user._id));
      toast.success("User deleted!");
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to delete user!");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Manage Users</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Role</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user, idx) => {
                const isSuperAdmin = user.originalRole === "super-admin";

                return (
                  <tr
                    key={user._id}
                    className={isSuperAdmin ? "bg-gray-100 text-gray-400" : ""}
                  >
                    <td className="border p-2">
                      <input
                        type="text"
                        value={isSuperAdmin ? "No action allowed" : user.name}
                        onChange={(e) =>
                          handleChange(idx, "name", e.target.value)
                        }
                        className={`border p-1 w-full ${
                          isSuperAdmin ? "bg-gray-200 cursor-not-allowed" : ""
                        }`}
                        disabled={isSuperAdmin}
                      />
                    </td>
                    <td className="border p-2">
                      <input
                        type="email"
                        value={isSuperAdmin ? "No action allowed" : user.email}
                        onChange={(e) =>
                          handleChange(idx, "email", e.target.value)
                        }
                        className={`border p-1 w-full ${
                          isSuperAdmin ? "bg-gray-200 cursor-not-allowed" : ""
                        }`}
                        disabled={isSuperAdmin}
                      />
                    </td>
                    <td className="border p-2">
                      <select
                        value={user.roles?.[0] || ""}
                        onChange={(e) =>
                          handleChange(idx, "roles", [e.target.value])
                        }
                        className={`border p-1 w-full ${
                          isSuperAdmin ? "bg-gray-200 cursor-not-allowed" : ""
                        }`}
                        disabled={isSuperAdmin}
                      >
                        <option value="">Select Role</option>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                        <option value="super-admin">Super Admin</option>
                      </select>
                    </td>
                    <td className="border p-2 flex gap-2">
                      <button
                        onClick={() => handleUpdate(user, idx)}
                        className={`px-2 py-1 rounded ${
                          isSuperAdmin
                            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                            : "bg-yellow-500 text-white"
                        }`}
                        disabled={isSuperAdmin}
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDelete(user)}
                        className={`px-2 py-1 rounded ${
                          isSuperAdmin
                            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                            : "bg-red-500 text-white"
                        }`}
                        disabled={isSuperAdmin}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default User;
