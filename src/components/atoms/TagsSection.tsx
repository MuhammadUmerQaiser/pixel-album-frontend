import React from "react";

const TagsSection: React.FC = () => {
  return (
    <div className="sidebar-section">
      <div className="section-header">
        <h3>RECENT TAGS</h3>
      </div>
      <div className="tags-list">
        <div className="tag-item">
          <div
            className="tag-color-bubble"
            style={{ backgroundColor: "#3b82f6" }}
          ></div>
          <span className="tag-name">Vacation</span>
          <span className="tag-count">24</span>
        </div>
        <div className="tag-item">
          <div
            className="tag-color-bubble"
            style={{ backgroundColor: "#10b981" }}
          ></div>
          <span className="tag-name">Nature</span>
          <span className="tag-count">18</span>
        </div>
        <div className="tag-item">
          <div
            className="tag-color-bubble"
            style={{ backgroundColor: "#f59e0b" }}
          ></div>
          <span className="tag-name">Events</span>
          <span className="tag-count">12</span>
        </div>
        <div className="tag-item">
          <div
            className="tag-color-bubble"
            style={{ backgroundColor: "#ef4444" }}
          ></div>
          <span className="tag-name">Family</span>
          <span className="tag-count">45</span>
        </div>
        <div className="tag-item">
          <div
            className="tag-color-bubble"
            style={{ backgroundColor: "#8b5cf6" }}
          ></div>
          <span className="tag-name">Travel</span>
          <span className="tag-count">32</span>
        </div>
      </div>
    </div>
  );
};

export default TagsSection;
