import React from "react";

const QuickActions: React.FC = () => {
  return (
    <div className="quick-actions">
      <h3>Quick Actions</h3>
      <div className="action-buttons">
        <button className="action-btn">
          <span className="action-icon">🖼️</span>
          <span className="action-text">Create Collage</span>
        </button>
        <button className="action-btn">
          <span className="action-icon">🎬</span>
          <span className="action-text">Create Video</span>
        </button>
        <button className="action-btn">
          <span className="action-icon">📤</span>
          <span className="action-text">Bulk Upload</span>
        </button>
        <button className="action-btn">
          <span className="action-icon">🔗</span>
          <span className="action-text">Share Album</span>
        </button>
      </div>
    </div>
  );
};

export default QuickActions;
