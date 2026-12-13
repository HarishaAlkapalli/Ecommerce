import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <h2>Hari Div Admin</h2>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="admin-content">
        <h1>Welcome, {user?.name}</h1>
        <p>Manage your Hari Div online store.</p>

        <div className="admin-cards">
          <div className="admin-card">
            <h3>Categories</h3>
            <p>Add and manage categories.</p>
          </div>

          <div className="admin-card">
            <h3>Products</h3>
            <p>Add, update and delete products.</p>
          </div>

          <div className="admin-card">
            <h3>Customers</h3>
            <p>View registered customers.</p>
          </div>

          <div className="admin-card">
            <h3>Orders</h3>
            <p>View and manage orders.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;