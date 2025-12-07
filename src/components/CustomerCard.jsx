import React from "react";

const CustomerCard = ({ customer }) => {
  return (
    <div className="customer-card">
      <img src={customer.image} alt={customer.name} className="customer-img" />
      <h3>{customer.name}</h3>
      <p>Email: {customer.email}</p>
      <p>Phone: {customer.phone}</p>
    </div>
  );
};

export default CustomerCard;
