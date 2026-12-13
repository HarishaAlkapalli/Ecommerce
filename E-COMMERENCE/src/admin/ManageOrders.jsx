
import { useState } from "react";

function ManageOrders() {
  const [order, setOrder] = useState(() => {
    try {
      const savedOrder = localStorage.getItem("shophub-last-order");
      return savedOrder ? JSON.parse(savedOrder) : null;
    } catch {
      return null;
    }
  });

  const [status, setStatus] = useState("Placed");

  const updateStatus = (newStatus) => {
    setStatus(newStatus);

    if (order) {
      const updatedOrder = {
        ...order,
        status: newStatus
      };

      localStorage.setItem(
        "shophub-last-order",
        JSON.stringify(updatedOrder)
      );

      setOrder(updatedOrder);
    }
  };

  return (
    <div className="admin-page">
      <h1>Manage Orders</h1>
      <p>View customer order details and update order status.</p>

      {!order ? (
        <div className="empty-state">
          <h2>No orders available</h2>
          <p>Orders will appear here after a customer places an order.</p>
        </div>
      ) : (
        <div className="order-admin-card">
          <h2>Order #{order.orderId}</h2>

          <p>
            <strong>Customer:</strong> {order.customer?.fullName}
          </p>

          <p>
            <strong>Email:</strong> {order.customer?.email}
          </p>

          <p>
            <strong>Phone:</strong> {order.customer?.phone}
          </p>

          <p>
            <strong>Address:</strong> {order.customer?.address},{" "}
            {order.customer?.city}, {order.customer?.state}
          </p>

          <p>
            <strong>Payment:</strong> {order.paymentMethod}
          </p>

          <p>
            <strong>Total:</strong> ₹{order.totalAmount}
          </p>

          <h3>Ordered Products</h3>

          {order.items?.map((item) => (
            <div className="order-product" key={item.id}>
              <span>{item.name}</span>
              <span>Qty: {item.quantity}</span>
              <span>₹{item.price * item.quantity}</span>
            </div>
          ))}

          <div className="order-status">
            <label htmlFor="orderStatus">
              <strong>Order Status:</strong>
            </label>

            <select
              id="orderStatus"
              value={order.status || status}
              onChange={(e) => updateStatus(e.target.value)}
            >
              <option value="Placed">Placed</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageOrders;
