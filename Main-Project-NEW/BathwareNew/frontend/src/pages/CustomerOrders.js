import React, { useEffect, useState } from "react";
import "./CustomerOrders.css";

function CustomerOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch customer orders
  useEffect(() => {
    const userId = localStorage.getItem('userId');
    
    if (!userId) {
      console.error("No userId found in localStorage");
      setLoading(false);
      return;
    }

    console.log("Fetching orders for userId:", userId);
    
    fetch(`http://localhost:8080/orders/user/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Orders data received:", data);
        setOrders(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching orders:", err);
        setOrders([]);
        setLoading(false);
      });
  }, []);

  // Format product names with commas
  const formatProductNames = (items) => {
    if (!items || items.length === 0) return "No items";
    return items.map(item => `${item.productName} (x${item.quantity})`).join(", ");
  };

  if (loading) {
    return (
      <div className="customer-orders-container">
        <h2>My Orders</h2>
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="customer-orders-container">
      <h2>My Orders</h2>
      <p className="subtitle">View all your orders and their status</p>

      {orders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders yet.</p>
          <a href="/shop" className="btn-primary">Browse Products</a>
        </div>
      ) : (
        <div className="orders-table-wrapper">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Quotation ID</th>
                <th>Products</th>
                <th>Total Amount</th>
                <th>Order Date</th>
                <th>Payment Status</th>
                <th>Delivery Status</th>
                <th>Delivery Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.orderId}>
                  <td>{order.orderId}</td>
                  <td>{order.quotationId}</td>
                  <td className="products-cell">
                    {formatProductNames(order.items)}
                  </td>
                  <td>Rs. {order.totalAmount}</td>
                  <td>{new Date(order.createdDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`status ${order.paymentStatus}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <span className={`status ${order.deliverStatus}`}>
                      {order.deliverStatus}
                    </span>
                  </td>
                  <td>
                    {order.deliveredDate 
                      ? new Date(order.deliveredDate).toLocaleDateString()
                      : "-"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default CustomerOrders;

