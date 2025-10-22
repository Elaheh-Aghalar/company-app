import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUsers, FaBoxOpen, FaShoppingCart, FaSearch } from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: "مشتریان", path: "/customers", icon: <FaUsers /> },
    { name: "محصولات", path: "/products", icon: <FaBoxOpen /> },
    { name: "فروش", path: "/sales", icon: <FaShoppingCart /> },
    { name: "جستجو", path: "/dashboard/search", icon: <FaSearch /> },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>داشبورد</h2>
      </div>

      <ul className="sidebar-links">
        {links.map((link) => (
          <li
            key={link.name}
            className={location.pathname === link.path ? "active" : ""}
          >
            <Link to={link.path} style={{ color: "#000", textDecoration: "none" }}>
              {link.icon}
              <span style={{ marginRight: "8px" }}>{link.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;