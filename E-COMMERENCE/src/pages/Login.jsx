import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import { User, Lock } from "lucide-react";

import { useAuth } from "../context/useAuth";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const { login } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    const result = await login(email, password);

    setLoading(false);

    if (!result.success) {
      alert(result.message);
      return;
    }

    alert("Welcome to HariDiv!");

    navigate("/products");
  };

  return (
    <div className="auth-page">

      <div className="auth-card">

        <p>Login to your HariDiv account</p>

        <form onSubmit={handleLogin}>

          <div className="auth-input">

            <User size={20} />

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="auth-input">

            <Lock size={20} />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>

          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="auth-link">

          Don't have an account?{" "}

          <Link to="/register">Create Account</Link>

        </p>

      </div>

    </div>
  );
}

export default Login;