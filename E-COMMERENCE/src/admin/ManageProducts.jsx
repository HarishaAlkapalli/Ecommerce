
import { useState } from "react";

function ManageProducts() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "HP Laptop",
      category: "Electronics",
      price: 50000
    },
    {
      id: 2,
      name: "Smartphone",
      category: "Electronics",
      price: 20000
    },
    {
      id: 3,
      name: "Casual Shirt",
      category: "Clothes",
      price: 1200
    }
  ]);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: ""
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(formData.price) <= 0) {
      alert("Price must be greater than zero.");
      return;
    }

    if (editingId !== null) {
      setProducts((current) =>
        current.map((product) =>
          product.id === editingId
            ? {
                ...product,
                ...formData,
                price: Number(formData.price)
              }
            : product
        )
      );

      setEditingId(null);
    } else {
      const newProduct = {
        id: Date.now(),
        ...formData,
        price: Number(formData.price)
      };

      setProducts((current) => [...current, newProduct]);
    }

    setFormData({
      name: "",
      category: "",
      price: ""
    });
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      category: product.category,
      price: String(product.price)
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts((current) =>
        current.filter((product) => product.id !== id)
      );
    }
  };

  return (
    <div className="manage-products">
      <h1>Manage Products</h1>

      <form onSubmit={handleSubmit} className="admin-product-form">
        <input
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothes">Clothes</option>
          <option value="Books">Books</option>
          <option value="Accessories">Accessories</option>
        </select>

        <input
          type="number"
          name="price"
          placeholder="Price"
          min="1"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editingId !== null ? "Update Product" : "Add Product"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setFormData({
                name: "",
                category: "",
                price: ""
              });
            }}
          >
            Cancel Edit
          </button>
        )}
      </form>

      <div className="admin-product-list">
        <h2>Product List</h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>₹{product.price.toLocaleString("en-IN")}</td>
                <td>
                  <button onClick={() => handleEdit(product)}>
                    Edit
                  </button>

                  <button onClick={() => handleDelete(product.id)}>
                    Delete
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

export default ManageProducts;
