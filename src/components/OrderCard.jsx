import React from "react";

const OrderCard = ({ order }) => {
  return (
    <div className="order-card">
      <h3>Order #{order.id}</h3>
      <p><strong>Customer:</strong> {order.customer_name}</p>
      <p><strong>Item:</strong> {order.item_name}</p>
      <p><strong>Quantity:</strong> {order.quantity}</p>
      <p><strong>Status:</strong> {order.status}</p>
    </div>
  );
};

export default OrderCard;
