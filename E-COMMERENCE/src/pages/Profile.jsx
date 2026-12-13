import { useState } from "react";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { user, isLoggedIn, updateUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(
    user?.name || user?.email?.split("@")[0] || ""
  );

  const [email, setEmail] = useState(user?.email || "");

  if (!isLoggedIn) {
    return (
      <div className="profile-page">
        <h2>Please login to view your profile</h2>
        <button onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();

    updateUser({ name, email });

    alert("Profile updated successfully!");
  };

  return (
    <div className="profile-page">
      <div className="profile-card">
        <h1>My Profile</h1>

        <p>
          <strong>Account Type:</strong> {user.role}
        </p>

        <form onSubmit={handleSave}>
          <label>Full Name</label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email Address</label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            Save Profile
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;