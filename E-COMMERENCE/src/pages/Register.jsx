import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { User, Mail, Lock, Phone } from "lucide-react";
import { useAuth } from "../context/useAuth";

function Register() {

  const navigate = useNavigate();

  const { registerUser } = useAuth();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must contain at least 6 characters");
      return;
    }

    if (!/^[0-9]{10}$/.test(formData.contactNumber.trim())) {
      alert("Please enter a valid 10-digit contact number");
      return;
    }

    setLoading(true);

    const result = await registerUser(
      formData.name,
      formData.email,
      formData.contactNumber,
      formData.password
    );

    setLoading(false);

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert("Registration successful! Please login.");

    navigate("/login");
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <h1>Create Account</h1>

        <p>Join HariDiv and start shopping</p>

        <form onSubmit={handleRegister}>

          <div className="auth-input">

            <User size={20} />

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />

          </div>

          <div className="auth-input">

            <Mail size={20} />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          <div className="auth-input">

            <Phone size={20} />

            <input
              type="tel"
              name="contactNumber"
              placeholder="Enter your 10-digit contact number"
              value={formData.contactNumber}
              onChange={handleChange}
              maxLength={10}
              required
            />

          </div>

          <div className="auth-input">

            <Lock size={20} />

            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />

          </div>

          <div className="auth-input">

            <Lock size={20} />

            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>

        </form>

        <p className="auth-link">

          Already have an account?{" "}

          <Link to="/login">Login</Link>

        </p>

      </div>

    </div>
  );
}

export default Register;