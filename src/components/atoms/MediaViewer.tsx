import React from "react";

interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  title: string;
  size: string;
  date: string;
}

interface MediaViewerProps {
  selectedMedia: MediaItem | null;
  onClose: () => void;
}

const MediaViewer: React.FC<MediaViewerProps> = ({
  selectedMedia,
  onClose,
}) => {
  if (!selectedMedia) return null;

  return (
    <div className="media-viewer-overlay" onClick={onClose}>
      <div className="media-viewer-container">
        <div className="media-viewer" onClick={(e) => e.stopPropagation()}>
          <div className="viewer-header">
            <div className="viewer-title">
              <h3>{selectedMedia.title}</h3>
              <span className="file-type">{selectedMedia.type}</span>
            </div>
            <button className="close-viewer" onClick={onClose}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M18 6L6 18M6 6l12 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="viewer-content">
            <div className="viewer-media">
              <div className="media-container">
                <img src={selectedMedia.url} alt={selectedMedia.title} />
                {selectedMedia.type === "video" && (
                  <div className="video-controls-overlay">
                    <button className="play-pause-btn">
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path d="M8 5v14l11-7z" fill="currentColor" />
                      </svg>
                    </button>
                    <div className="video-progress">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: "30%" }}
                        ></div>
                      </div>
                      <div className="time-display">
                        <span>1:24</span> / <span>4:36</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="viewer-sidebar">
              <div className="file-info">
                <h4>File Information</h4>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="info-label">Type</span>
                    <span className="info-value">{selectedMedia.type}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Size</span>
                    <span className="info-value">{selectedMedia.size}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Date</span>
                    <span className="info-value">{selectedMedia.date}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Dimensions</span>
                    <span className="info-value">1920 × 1080</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Format</span>
                    <span className="info-value">
                      {selectedMedia.type === "image" ? "JPEG" : "MP4"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="action-section">
                <h4>Actions</h4>
                <div className="action-buttons-grid">
                  <button className="action-btn primary">
                    <span className="btn-icon">⬇️</span>
                    <span className="btn-text">Download</span>
                  </button>
                  <button className="action-btn secondary">
                    <span className="btn-icon">🔗</span>
                    <span className="btn-text">Share</span>
                  </button>
                  <button className="action-btn secondary">
                    <span className="btn-icon">✏️</span>
                    <span className="btn-text">Edit</span>
                  </button>
                  <button className="action-btn danger">
                    <span className="btn-icon">🗑️</span>
                    <span className="btn-text">Delete</span>
                  </button>
                </div>
              </div>

              <div className="tags-section">
                <h4>Tags</h4>
                <div className="tags-container">
                  <span className="tag">Vacation</span>
                  <span className="tag">Beach</span>
                  <span className="tag">Summer</span>
                  <button className="add-tag-btn">+ Add Tag</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MediaViewer;
