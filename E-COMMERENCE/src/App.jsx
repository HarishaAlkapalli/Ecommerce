
import { useEffect, useState } from "react";
import api from "./services/api";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Categories from "./pages/Categories";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
//import AdminLogin from "./pages/AdminLogin";
//import AdminDashboard from "./admin/AdminDashboard";
import ManageProducts from "./admin/ManageProducts";
import ManageCategories from "./admin/ManageCategories";
import ManageOrders from "./admin/ManageOrders";

//import AdminRoute from "./components/AdminRoute";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";

import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";


import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";


/* =====================================
   HOME PAGE
===================================== */

function Home() {
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Load categories and products from Spring Boot backend
  useEffect(() => {
    Promise.all([
      api.get("/categories"),
      api.get("/products")
    ])
      .then(([categoryResponse, productResponse]) => {
        setCategories(
          categoryResponse.data.filter(
            (category) => category.categoryName
          )
        );

        setProducts(productResponse.data);
      })
      .catch((error) => {
        console.error("Error loading home page:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Search products
  const filteredProducts = products
    .filter((product) =>
      (product.productName || "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .slice(0, 8);

  // Category fallback images
  const getCategoryImage = (category) => {
    if (category.imageUrl) {
      return category.imageUrl;
    }

    const name = (category.categoryName || "").toLowerCase();

    if (name.includes("electronic")) {
      return "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800";
    }

    if (
      name.includes("cloth") ||
      name.includes("fashion")
    ) {
      return "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800";
    }

    if (name.includes("home")) {
      return "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800";
    }

    return "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800";
  };

  if (loading) {
    return (
      <div className="sh-loading">
        <p>Preparing your shopping experience...</p>
      </div>
    );
  }

  return (
    <main id="shophub-home">

      {/* HERO SECTION */}

      <section className="sh-hero">
        <div className="sh-hero-content">

          <span className="sh-eyebrow">
            WELCOME TO HariDiv
          </span>

          <h1>
            Discover Products
            <br />
            <span>You Will Love.</span>
          </h1>
		  

          <p>
            Explore quality products, everyday essentials,
            electronics and fashion — all in one place.
          </p>

          <Link to="/products" className="sh-primary-btn">
            Explore Collection <span>→</span>
          </Link>

        </div>
      </section>


      {/* CATEGORY SECTION */}

      <section className="sh-section">

        <div className="sh-section-heading">

          <span className="sh-eyebrow">
            EXPLORE OUR COLLECTION
          </span>

          <h2>Shop By Category</h2>

          <p>
            Find something you'll love in every collection.
          </p>

        </div>

        <div className="sh-category-grid">

          {categories.map((category) => (

            <article
              className="sh-category-card"
              key={category.id}
              onClick={() =>
                navigate(`/products?categoryId=${category.id}`)
              }
            >

              <div className="sh-category-image">

                <img
                  src={getCategoryImage(category)}
                  alt={category.categoryName}
                />

                <span className="sh-image-arrow">
                  ↗
                </span>

              </div>

              <div className="sh-category-info">

                <div>
                  <h3>{category.categoryName}</h3>

                  <p>
                    {category.description ||
                      "Explore the collection"}
                  </p>
                </div>

                <span className="sh-category-link">
                  Shop now →
                </span>

              </div>

            </article>

          ))}

        </div>

        <div className="sh-centered">

          <Link to="/categories" className="sh-outline-btn">
            View All Categories
          </Link>

        </div>

      </section>


      {/* FEATURED PRODUCTS */}

      <section className="sh-featured-section">

        <div className="sh-section-heading">

          <span className="sh-eyebrow">
            OUR SELECTION
          </span>

          <h2>Featured Products</h2>

          <p>
            Discover products selected from our store.
          </p>

        </div>

        <div className="sh-search-wrap">

          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <span>⌕</span>

        </div>

        <div className="sh-product-grid">

          {filteredProducts.map((product) => (

            <article
              className="sh-product-card"
              key={product.id}
            >

              <div className="sh-product-image">

                <img
                  src={
                    product.imageUrl ||
                    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700"
                  }
                  alt={product.productName}
                />

                <span className="sh-product-label">
                  {product.categoryName || "ShopHub"}
                </span>

              </div>

              <div className="sh-product-info">

                <p>
                  {product.brand || product.categoryName}
                </p>

                <h3>{product.productName}</h3>

                <div className="sh-product-bottom">

                  <strong>
                    ₹{Number(product.price).toLocaleString("en-IN")}
                  </strong>

                  <button
                    onClick={() =>
                      navigate(`/product/${product.id}`)
                    }
                  >
                    View Product →
                  </button>

                </div>

              </div>

            </article>

          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="sh-no-products">
            No products found. Try another search.
          </p>
        )}

        <div className="sh-centered">

          <Link to="/products" className="sh-primary-btn">
            View All Products
          </Link>

        </div>

      </section>


      {/* PROMOTIONAL SECTION */}

      <section className="sh-promo">

        <div>

          <span className="sh-eyebrow">
            YOUR SHOPPING DESTINATION
          </span>

          <h2>
            Good finds. Great everyday choices.
          </h2>

          <p>
            Browse our collections and discover something new.
          </p>

          <Link to="/products" className="sh-light-btn">
            Start Shopping →
          </Link>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="sh-footer">

        <div className="sh-footer-content">

          <div>

            <h2>HariDiv</h2>

            <p>
              Your everyday destination for products
              you'll love.
            </p>

          </div>

          <div>

            <h3>Explore</h3>

            <Link to="/">Home</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/products">Products</Link>

          </div>

          <div>

            <h3>Account</h3>

            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>
            <Link to="/cart">Shopping Cart</Link>

          </div>

        </div>

        <div className="sh-footer-bottom">

          © {new Date().getFullYear()} HariDiv.
          All rights reserved.

        </div>

      </footer>

    </main>
  );
}


/* =====================================
   MAIN APP COMPONENT
===================================== */

function App() {

  return (

    <AuthProvider>

      <CartProvider>

        <BrowserRouter>

          {/* Common Navbar */}

          <Navbar />

          <Routes>

            {/* PUBLIC ROUTES */}

            <Route path="/" element={<Home />} />

            <Route
              path="/categories"
              element={<Categories />}
            />

            <Route
              path="/products"
              element={<Products />}
            />

            <Route
              path="/product/:id"
              element={<ProductDetails />}
            />

            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

            <Route
              path="/checkout"
              element={<Checkout />}
            />


            {/* ORDER SUCCESS */}

            <Route
              path="/order-success"
              element={<OrderSuccess />}
            />


            {/* LOGGED-IN USER ROUTES */}

            <Route element={<ProtectedRoute />}>

              <Route
                path="/my-orders"
                element={<MyOrders />}
              />

              <Route
                path="/profile"
                element={<Profile />}
              />

            </Route>


            {/* ADMIN ROUTES */}

			
			{/* Admin Login - Public route */}
			<Route path="/admin/login" element={<AdminLogin />} />

			{/* Admin Dashboard and management - Protected routes */}
			<Route element={<AdminRoute />}>
			  <Route path="/admin" element={<AdminDashboard />} />
			  <Route path="/admin/products" element={<ManageProducts />} />
			  <Route path="/admin/categories" element={<ManageCategories />} />
			  <Route path="/admin/orders" element={<ManageOrders />} />
			</Route>

          </Routes>

        </BrowserRouter>

      </CartProvider>

    </AuthProvider>

  );
}

export default App;
