import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Customers from "./pages/Customers";
import Orders from "./pages/Orders";

const App = () => (
  <Router>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/orders" element={<Orders />} />
    </Routes>
  </Router>
);

export default App;
