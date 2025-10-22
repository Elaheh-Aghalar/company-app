// src/pages/Dashboard.jsx
import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

const Dashboard = () => {
  const [isDarkMode, setIsDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
    document.body.classList.toggle("light", !isDarkMode);
  }, [isDarkMode]);

  return (
    <div className={`dashboard-container ${isDarkMode ? "dark" : "light"}`}>
      <Sidebar />
      <div className="dashboard-content">
        <h1>Welcome to the Site</h1>
        <p></p>
      </div>
    </div>
  );
};

export default Dashboard;