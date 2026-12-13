
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {

  const {
    cartItems,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  } = useCart();

  const navigate = useNavigate();

  return (
    <div className="cart-page">

      {/* Page Heading */}
      <div className="cart-heading">
        <h1>Shopping Cart</h1>
        <p>You have {cartCount} items in your cart</p>
      </div>

      {cartItems.length === 0 ? (

        /* Empty Cart */
        <div className="empty-cart">

          <ShoppingCart size={65} />

          <h2>Your Cart is Empty</h2>

          <p>
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>

        </div>

      ) : (

        <div className="cart-container">

          {/* Cart Products */}
          <div className="cart-products">

            {cartItems.map((item) => (

              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="cart-item-info">

                  <h3>{item.name}</h3>

                  <p className="cart-category">
                    {item.category}
                  </p>

                  <h4>
                    ₹{item.price.toLocaleString("en-IN")}
                  </h4>

                  {/* Quantity Controls */}
                  <div className="quantity-controls">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>

                  </div>

                  <p className="item-subtotal">
                    Subtotal: ₹
                    {(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>

                  {/* Remove Product */}
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>

                </div>

              </div>

            ))}

            {/* Continue Shopping */}
            <button
              className="back-shopping-btn"
              onClick={() => navigate("/products")}
            >
              <ArrowLeft size={17} />
              Continue Shopping
            </button>

          </div>

          {/* Order Summary */}
          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Total Items</span>
              <span>{cartCount}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>
                ₹{cartTotal.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="summary-row">
              <span>Delivery Charges</span>
              <span>Free</span>
            </div>

            <hr />

            <div className="summary-total">
              <h3>Grand Total</h3>
              <h3>
                ₹{cartTotal.toLocaleString("en-IN")}
              </h3>
            </div>

            <button
              className="checkout-btn"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>

            <button
              className="clear-cart-btn"
              onClick={clearCart}
            >
              Clear Entire Cart
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;
