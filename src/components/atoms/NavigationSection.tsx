import React from "react";

const NavigationSection: React.FC = () => {
  return (
    <div className="sidebar-section">
      <h3>LIBRARY</h3>
      <div className="nav-items">
        <div className="nav-item active">
          <div className="nav-item-content">
            <span className="nav-icon">🏠</span>
            <span className="nav-text">Home</span>
          </div>
          <div className="nav-indicator"></div>
        </div>
        <div className="nav-item">
          <div className="nav-item-content">
            <span className="nav-icon">⭐</span>
            <span className="nav-text">Favorites</span>
            <span className="nav-badge">12</span>
          </div>
        </div>
        <div className="nav-item">
          <div className="nav-item-content">
            <span className="nav-icon">🕒</span>
            <span className="nav-text">Recent</span>
          </div>
        </div>
        <div className="nav-item">
          <div className="nav-item-content">
            <span className="nav-icon">👤</span>
            <span className="nav-text">Shared with me</span>
            <span className="nav-badge">8</span>
          </div>
        </div>
        <div className="nav-item">
          <div className="nav-item-content">
            <span className="nav-icon">🗑️</span>
            <span className="nav-text">Trash</span>
            <span className="nav-badge">23</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavigationSection;
