import React from "react";

const StorageSection: React.FC = () => {
  return (
    <div className="sidebar-footer">
      <div className="storage-card">
        <div className="storage-header">
          <div className="storage-icon">💾</div>
          <div className="storage-info">
            <div className="storage-title">Storage</div>
            <div className="storage-stats">15.2 GB / 25 GB</div>
          </div>
        </div>
        <div className="storage-bar-container">
          <div className="storage-bar">
            <div className="storage-progress" style={{ width: "65%" }}>
              <div className="progress-glow"></div>
            </div>
          </div>
          <div className="storage-percent">65%</div>
        </div>
        <button className="upgrade-plan-btn">
          <span>Upgrade Plan</span>
          <span className="upgrade-arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default StorageSection;
