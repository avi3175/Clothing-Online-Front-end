import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const API_BASE = "https://ecommerce-backend-xi-six.vercel.app/api";

const Category = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const api = axios.create({
    baseURL: API_BASE,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/categories");
      setCategories(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch categories!");
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!newCategory.trim()) return toast.error("Category name required!");
    try {
      await api.post("/categories", { name: newCategory });
      toast.success("Category created!");
      setNewCategory("");
      fetchCategories();
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to create category!");
    }
  };

  const handleUpdate = async (id, name) => {
    if (!name.trim()) return toast.error("Category name cannot be empty!");
    try {
      await api.put(`/categories/${id}`, { name });
      toast.success("Category updated!");
      fetchCategories();
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to update category!");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await api.delete(`/categories/${id}`);
      toast.success("Category deleted!");
      setCategories(categories.filter((c) => c._id !== id));
    } catch (err) {
      console.error(err.response || err);
      toast.error(err.response?.data?.message || "Failed to delete category!");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="p-4"  style={{ fontFamily: "'Story Script', cursive" }} >
      <h2 className="text-xl font-bold mb-4">Manage Categories</h2>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="New category name"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={handleCreate}
          className="px-4 py-2 border-2 border-blue-950 text-blue700 rounded"
        >
          Add
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border">Name</th>
                <th className="p-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length > 0 ? (
                categories.map((c) => (
                  <tr key={c._id} className="border-t">
                    <td className="p-3 border">
                      <input
                        type="text"
                        defaultValue={c.name}
                        onBlur={(e) => handleUpdate(c._id, e.target.value)}
                        className="border p-1 w-full"
                      />
                    </td>
                    <td className="p-3 border flex gap-2">
                      <button
                        onClick={() => handleDelete(c._id)}
                        className="px-3 py-1 border-2 border-blue-950 text-red-950 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="p-3 text-center text-gray-500">
                    No categories found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Category;
