import React from "react";

const Header: React.FC = () => {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div className="logo-section">
          <div className="app-logo">
            <div className="logo-icon">
              <div className="camera-shape">
                <div className="lens"></div>
                <div className="flash"></div>
              </div>
            </div>
            <h1>PixelAlbum</h1>
          </div>
        </div>

        <div className="header-actions">
          <div className="search-bar">
            <input type="text" placeholder="Search photos, videos..." />
            <span className="search-icon">🔍</span>
          </div>

          <div className="notification-bell">
            <span className="bell-icon">🔔</span>
            <span className="notification-dot"></span>
          </div>

          <div className="user-menu">
            <div className="user-avatar">
              <img src="/src/assets/profile.jpg" alt="User" />
            </div>
            <div className="user-info">
              <span className="user-name">John Doe</span>
              <span className="user-role">Pro Member</span>
            </div>
            <span className="dropdown-arrow">▼</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
