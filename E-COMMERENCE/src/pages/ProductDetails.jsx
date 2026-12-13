
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart, ArrowLeft } from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/useAuth";
import api from "../services/api";

const fallbackImage =
  "https://via.placeholder.com/800x600?text=Product";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();

  useEffect(() => {
    api.get("/products")
      .then((response) => {
        const foundProduct = response.data.find(
          (item) => item.id === Number(id)
        );

        setProduct(foundProduct || null);
      })
      .catch((err) => {
        console.error("Error loading product:", err);
        setError("Unable to load product.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading product...</p>;

  if (error) return <p>{error}</p>;

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      alert("Please login to add products to your cart");
      navigate("/login");
      return;
    }

    addToCart({
      id: product.id,
      name: product.productName,
      category: product.categoryName,
      price: product.price,
      image: product.imageUrl || fallbackImage,
      stockQuantity: product.quantity,
      quantity: quantity
    });

    alert(`${product.productName} added to cart!`);
  };

  const handleBuyNow = () => {
    if (!isLoggedIn) {
      alert("Please login before purchasing");
      navigate("/login");
      return;
    }

    addToCart({
      id: product.id,
      name: product.productName,
      category: product.categoryName,
      price: product.price,
      image: product.imageUrl || fallbackImage,
      stockQuantity: product.quantity,
      quantity: quantity
    });

    navigate("/cart");
  };

  return (
    <div className="product-details-page">
      <button
        className="back-btn"
        onClick={() => navigate("/products")}
      >
        <ArrowLeft size={18} />
        Back to Products
      </button>

      <div className="product-details-container">
        <div className="details-image">
          <img
            src={product.imageUrl || fallbackImage}
            alt={product.productName}
          />
        </div>

        <div className="details-info">
          <p className="details-category">
            {product.categoryName}
          </p>

          <h1>{product.productName}</h1>

          {product.brand && <p>Brand: {product.brand}</p>}

          <h2>
            ₹{Number(product.price).toLocaleString("en-IN")}
          </h2>

          <p>Available stock: {product.quantity}</p>

          <div className="quantity-section">
            <label>Quantity:</label>

            <button
              disabled={quantity <= 1}
              onClick={() =>
                setQuantity((current) => Math.max(1, current - 1))
              }
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              disabled={quantity >= product.quantity}
              onClick={() =>
                setQuantity((current) =>
                  Math.min(product.quantity, current + 1)
                )
              }
            >
              +
            </button>
          </div>

          <h3>
            Total: ₹
            {(product.price * quantity).toLocaleString("en-IN")}
          </h3>

          <div className="details-actions">
            <button
              className="cart-btn"
              disabled={product.quantity <= 0}
              onClick={handleAddToCart}
            >
              <ShoppingCart size={18} />
              Add To Cart
            </button>

            <button
              className="buy-btn"
              disabled={product.quantity <= 0}
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
