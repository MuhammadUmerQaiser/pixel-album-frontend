import React from "react";

const StatsCards: React.FC = () => {
  return (
    <div className="stats-cards">
      <div className="stat-card">
        <div className="stat-icon photo">📷</div>
        <div className="stat-info">
          <div className="stat-number">1,248</div>
          <div className="stat-label">Photos</div>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-icon video">🎥</div>
        <div className="stat-info">
          <div className="stat-number">89</div>
          <div className="stat-label">Videos</div>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-icon album">📁</div>
        <div className="stat-info">
          <div className="stat-number">12</div>
          <div className="stat-label">Albums</div>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-icon storage">💾</div>
        <div className="stat-info">
          <div className="stat-number">15.2 GB</div>
          <div className="stat-label">Storage Used</div>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
