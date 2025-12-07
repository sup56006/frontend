import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import CustomerCard from "../components/CustomerCard";

const Customers = () => {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    api.get("/customers")
      .then((res) => setCustomers(res.data))
      .catch((err) => console.error("Error fetching customers:", err));
  }, []);

  return (
    <div className="customers-page">
      <h1>Our Customers</h1>
      <div className="grid-container">
        {customers.map((cust) => (
          <CustomerCard key={cust.id} customer={cust} />
        ))}
      </div>
    </div>
  );
};

export default Customers;
