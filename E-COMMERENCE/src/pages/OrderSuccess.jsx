
import "./OrderSuccess.css";

import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle,
  Package,
  ShoppingBag,
  Download
} from "lucide-react";

// Prevent order details from being interpreted as HTML
const escapeHtml = (value) => {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const characters = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return characters[character];
  });
};

function OrderSuccess() {
  const navigate = useNavigate();

  const savedOrder = localStorage.getItem("shophub-last-order");
  const order = savedOrder ? JSON.parse(savedOrder) : null;

  const formatPrice = (price) =>
    Number(price || 0).toLocaleString("en-IN");

  const downloadReceipt = () => {
    const receiptWindow = window.open("", "_blank");

    if (!receiptWindow) {
      alert("Please allow pop-ups to download your receipt.");
      return;
    }

    const customer = order.customer || {};

    const customerDetails = [
      ["Name", customer.fullName],
      ["Email", customer.email],
      ["Phone", customer.phone],
      [
        "Address",
        [
          customer.address,
          customer.city,
          customer.state,
          customer.pincode
        ].filter(Boolean).join(", ")
      ]
    ]
      .filter(([, value]) => value)
      .map(
        ([label, value]) =>
          `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`
      )
      .join("");

    const productRows = (order.items || [])
      .map((item) => `
        <tr>
          <td>${escapeHtml(item.name)}</td>
          <td>${escapeHtml(item.quantity)}</td>
          <td>₹${formatPrice(item.price)}</td>
          <td>₹${formatPrice(Number(item.price) * Number(item.quantity))}</td>
        </tr>
      `)
      .join("");

    const logoUrl = `${window.location.origin}/images/Firefly_Resize.png`;

    receiptWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Hari Div - Order Receipt</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body {
            font-family: Arial, sans-serif;
            color: #333;
            padding: 30px;
            max-width: 800px;
            margin: auto;
          }
          .header {
            text-align: center;
            border-bottom: 2px solid #6c63ff;
            padding-bottom: 20px;
          }
          .logo {
            width: 150px;
            max-height: 90px;
            object-fit: contain;
          }
          h1 { color: #5145d8; margin-bottom: 5px; }
          .section { margin-top: 25px; }
          .details p { margin: 9px 0; }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 12px 8px;
            text-align: left;
          }
          th { background: #f3f1ff; }
          .total {
            text-align: right;
            font-size: 20px;
            font-weight: bold;
            margin-top: 20px;
            color: #5145d8;
          }
          .footer {
            text-align: center;
            margin-top: 40px;
            color: #777;
          }
          @media print {
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <img class="logo" src="${logoUrl}" alt="Hari Div Logo">
          <h1>Hari Div</h1>
          <p>Thank you for shopping with us!</p>
          <h2>Order Receipt</h2>
        </div>

        <div class="section details">
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> ${escapeHtml(order.orderId)}</p>
          <p><strong>Order Date:</strong> ${escapeHtml(order.orderDate)}</p>
          <p><strong>Payment Method:</strong> ${escapeHtml(order.paymentMethod)}</p>
          ${customerDetails}
        </div>

        <div class="section">
          <h3>Purchased Products</h3>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>${productRows}</tbody>
          </table>
          <div class="total">
            Total Amount: ₹${formatPrice(order.totalAmount)}
          </div>
        </div>

        <div class="footer">
          <p>Thank you for choosing Hari Div.</p>
        </div>

        <script>
          window.onload = function () {
            window.print();
          };
        </script>
      </body>
      </html>
    `);

    receiptWindow.document.close();
  };

  if (!order) {
    return (
      <div className="order-success">
        <h2>No order details found</h2>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="order-success">
      <div className="success-card">

        <img
          src="/images/HariDiv-logo.png"
          alt="Hari Div Logo"
          className="success-logo"
        />
<br/>
        <CheckCircle size={65} color="green" />

        <h1>Order Placed Successfully!</h1>
        <p>Thank you for shopping with Hari Div.</p>

        <div className="order-info">
          <h3>Order Details</h3>

          <p>
            <strong>Order ID:</strong>
            <span>{order.orderId}</span>
          </p>

          <p>
            <strong>Order Date:</strong>
            <span>{order.orderDate}</span>
          </p>

          <p>
            <strong>Payment:</strong>
            <span>{order.paymentMethod}</span>
          </p>

          <p>
            <strong>Total Amount:</strong>
            <strong>₹{formatPrice(order.totalAmount)}</strong>
          </p>
        </div>

        <h3>Purchased Products</h3>

        {order.items.map((item, index) => (
          <div className="success-item" key={item.id ?? index}>
            <span>{item.name} × {item.quantity}</span>
            <span>
              ₹{formatPrice(Number(item.price) * Number(item.quantity))}
            </span>
          </div>
        ))}

        <div className="success-actions">
          <button onClick={downloadReceipt}>
            <Download size={18} /> Download Receipt
          </button>

          <button onClick={() => navigate("/products")}>
            <ShoppingBag size={18} /> Continue Shopping
          </button>

          <button onClick={() => navigate("/my-orders")}>
            <Package size={18} /> My Orders
          </button>
        </div>

      </div>
    </div>
  );
}

export default OrderSuccess;
