import React from "react";

const OrderCard = ({ order }) => {
  return (
    <div className="card">
      <h3>Order #{order.id}</h3>
      <p>Customer: {order.customer_name}</p>
      <p>Total: ${order.total}</p>
    </div>
  );
};

export default OrderCard;
