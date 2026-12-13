import "./Checkout.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
	const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: ""
  });

  const [paymentMethod, setPaymentMethod] = useState("COD");

  // Update form values
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  // Place order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/products");
      return;
    }

    const order = {
      orderId: Date.now(),
      customer: formData,
      items: cartItems,
      totalAmount: cartTotal,
      paymentMethod,
      orderDate: new Date().toLocaleDateString()
    };

    // Temporary localStorage storage
	// Get all previously saved orders
	const existingOrders = JSON.parse(
	  localStorage.getItem("shophub-orders") || "[]"
	);

	// Preserve an older order created before we added order history
	const previousLastOrder = JSON.parse(
	  localStorage.getItem("shophub-last-order") || "null"
	);

	if (
	  previousLastOrder &&
	  !existingOrders.some(
	    (item) => item.orderId === previousLastOrder.orderId
	  )
	) {
	  existingOrders.push(previousLastOrder);
	}

	// Add the new order at the beginning
	existingOrders.unshift(order);

	// Save complete order history
	localStorage.setItem(
	  "shophub-orders",
	  JSON.stringify(existingOrders)
	);

	// Keep the latest order for Order Success page
	localStorage.setItem("shophub-last-order", JSON.stringify(order));

	// Clear cart after placing order
	clearCart();

	navigate("/order-success");
    alert("Order placed successfully!");

  };

  // Empty cart check
  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>Your cart is empty</h2>

        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">

      <h1>Checkout</h1>
      <p>Complete your delivery details to place your order.</p>

      <div className="checkout-container">

        {/* Delivery Form */}
        <form
          className="checkout-form"
          onSubmit={handlePlaceOrder}
        >

          <h2>Delivery Details</h2>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Mobile Number"
            value={formData.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit mobile number"
            required
          />

          <textarea
            name="address"
            placeholder="Full Delivery Address"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="pincode"
            placeholder="PIN Code"
            value={formData.pincode}
            onChange={handleChange}
            pattern="[0-9]{6}"
            title="Enter a valid 6-digit PIN code"
            required
          />

          {/* Payment Method */}
          <h2>Payment Method</h2>

          <label className="payment-option">
            <input
              type="radio"
              name="payment"
              value="COD"
              checked={paymentMethod === "COD"}
              onChange={(e) => setPaymentMethod(e.target.value)}
            />
            Cash on Delivery
          </label>

          <button
            type="submit"
            className="checkout-btn"
          >
            Place Order
          </button>

        </form>

        {/* Order Summary */}
        <div className="checkout-summary">

          <h2>Order Summary</h2>

          {cartItems.map((item) => (
            <div className="checkout-item" key={item.id}>

              <div>
                <h4>{item.name}</h4>
                <p>Quantity: {item.quantity}</p>
              </div>

              <p>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </p>

            </div>
          ))}

          <hr />

          <div className="summary-row">
            <span>Total Items</span>
            <span>
              {cartItems.reduce(
                (total, item) => total + item.quantity,
                0
              )}
            </span>
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{cartTotal.toLocaleString("en-IN")}</span>
          </div>

          <div className="summary-row">
            <span>Delivery</span>
            <span>FREE</span>
          </div>

          <div className="summary-total">
            <strong>Grand Total</strong>
            <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Checkout;
