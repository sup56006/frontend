import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import MenuCard from "../components/MenuCard";

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    api.get("/menu") // FastAPI endpoint
      .then(res => setMenuItems(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="menu-page">
      {menuItems.map(item => (
        <MenuCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default Menu;
