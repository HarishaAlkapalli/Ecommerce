import "./MyOrders.css";
import { Link } from "react-router-dom";

function MyOrders() {
	const orders = JSON.parse(
	  localStorage.getItem("shophub-orders") || "[]"
	);
  return (
    <div className="my-orders-page">
      <h1>My Orders</h1>
      <p>View your recent purchases.</p>

      {orders.length === 0 ? (
        <div className="empty-orders">
          <h2>No Orders Yet</h2>
          <p>You haven't placed any orders.</p>

          <Link to="/products">
            Start Shopping
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div className="order-card" key={order.orderId}>
            <div className="order-header">
              <h3>Order #{order.orderId}</h3>
              <span>Placed: {order.orderDate}</span>
            </div>

            {order.items.map((item) => (
              <div className="order-product" key={item.id}>
                <span>{item.name}</span>
                <span>Qty: {item.quantity}</span>
                <span>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}

            <div className="order-footer">
              <strong>
                Total: ₹{order.totalAmount.toLocaleString("en-IN")}
              </strong>
              <span>Payment: {order.paymentMethod}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;
