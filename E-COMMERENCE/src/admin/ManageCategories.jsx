
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";

function ManageCategories() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Electronics" },
    { id: 2, name: "Clothes" },
    { id: 3, name: "Books" },
    { id: 4, name: "Home Appliances" },
    { id: 5, name: "Mobiles" },
    { id: 6, name: "Accessories" }
  ]);

  const [categoryName, setCategoryName] = useState("");
  const [editingId, setEditingId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = categoryName.trim();

    if (!name) {
      alert("Please enter a category name");
      return;
    }

    const alreadyExists = categories.some(
      (category) =>
        category.name.toLowerCase() === name.toLowerCase() &&
        category.id !== editingId
    );

    if (alreadyExists) {
      alert("Category already exists");
      return;
    }

    if (editingId !== null) {
      setCategories((current) =>
        current.map((category) =>
          category.id === editingId
            ? { ...category, name }
            : category
        )
      );
      setEditingId(null);
    } else {
      setCategories((current) => [
        ...current,
        { id: Date.now(), name }
      ]);
    }

    setCategoryName("");
  };

  const handleEdit = (category) => {
    setCategoryName(category.name);
    setEditingId(category.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    setCategories((current) =>
      current.filter((category) => category.id !== id)
    );
  };

  const cancelEdit = () => {
    setCategoryName("");
    setEditingId(null);
  };

  return (
    <div className="admin-page">
      <h1>Manage Categories</h1>
      <p>Add, update and remove product categories.</p>

      <form className="admin-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter category name"
          value={categoryName}
          onChange={(e) => setCategoryName(e.target.value)}
        />

        <button type="submit">
          <Plus size={18} />
          {editingId !== null ? "Update Category" : "Add Category"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Category Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.id}</td>
                <td>{category.name}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(category)}
                  >
                    <Pencil size={16} /> Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(category.id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageCategories;
