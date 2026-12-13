import { useCart } from "../context/CartContext";
import { useState } from "react";
import {
  ShoppingCart,
  User,
  Menu,
  X,
  Package
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/useAuth";

function Navbar() {
  const { cartCount } = useCart();
  const { isLoggedIn, logout, user } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sh-navbar">
      <div className="sh-navbar-inner">

      
		<Link to="/" className="sh-logo">
		  <img
		    src="/images/HariDiv-logo.png"
		    alt="Hari Div"
		    className="sh-logo-image"
		  />			
			          <small>YOUR EVERYDAY STORE</small>
		</Link>
        <nav className={`sh-nav-links ${menuOpen ? "sh-nav-open" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/categories" onClick={closeMenu}>Categories</Link>
          <Link to="/products" onClick={closeMenu}>Products</Link>
        </nav>

        <div className="sh-nav-actions">

		{isLoggedIn ? (
		  <>
		    <span className="sh-welcome-user">
		      Hi, {user?.email?.split("@")[0] || "User"}
		    </span>

		    <Link
		      to="/my-orders"
		      className="sh-nav-icon"
		      onClick={closeMenu}
		    >
		      <Package size={20} />
		      <span>My Orders</span>
		    </Link>

		    <button
		      className="sh-nav-login-btn"
		      onClick={handleLogout}
		    >
		      Logout
		    </button>
		  </>
		
          ) : (
            <Link
              to="/login"
              className="sh-nav-icon"
              aria-label="Login"
            >
              <User size={21} />
              <span>Login</span>
            </Link>
          )}

          <Link
            to="/cart"
            className="sh-cart-link"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={22} />
            <span>Cart</span>
            <span className="sh-cart-count">{cartCount}</span>
          </Link>

          <button
            className="sh-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>
    </header>
  );
}

export default Navbar;
