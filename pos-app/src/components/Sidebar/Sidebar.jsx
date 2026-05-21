// src/components/Sidebar.jsx
import React from 'react';
import './Sidebar.css'; // Import file CSS vào đây

export default function Sidebar({ activeTab, setActiveTab }) {
  return (
    <div className="sidebar-container">
      <div style={{ fontSize: '32px' }}>☕</div>
      
      <button 
        onClick={() => setActiveTab("sales")}
        className={`nav-button ${activeTab === "sales" ? "active" : ""}`}
      >
        🛒
      </button>

      <button 
        onClick={() => setActiveTab("dashboard")}
        className={`nav-button ${activeTab === "dashboard" ? "active" : ""}`}
      >
        📊
      </button>
    </div>
  );
}