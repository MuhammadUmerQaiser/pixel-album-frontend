import React from "react";

interface Directory {
  id: string;
  name: string;
  type: "folder" | "album";
  items: number;
  subDirectories?: Directory[];
}

interface DirectoryItemProps {
  directory: Directory;
  selectedDirectory: string | null;
  expandedDirectories: Set<string>;
  onDirectoryClick: (directory: Directory) => void;
  onToggleDirectory: (directoryId: string) => void;
}

const DirectoryItem: React.FC<DirectoryItemProps> = ({
  directory,
  selectedDirectory,
  expandedDirectories,
  onDirectoryClick,
  onToggleDirectory,
}) => {
  return (
    <div className="directory-item">
      <div
        className={`directory-main ${
          selectedDirectory === directory.id ? "selected" : ""
        }`}
        onClick={() => onDirectoryClick(directory)}
      >
        <div className="directory-info">
          <div className="directory-icon-wrapper">
            <span className="directory-icon">
              {directory.type === "folder" ? (
                <div className="folder-icon">
                  <div className="folder-back"></div>
                  <div className="folder-front"></div>
                </div>
              ) : (
                <div className="album-icon">
                  <div className="album-cover"></div>
                  <div className="album-spine"></div>
                </div>
              )}
            </span>
          </div>
          <div className="directory-details">
            <span className="directory-name">{directory.name}</span>
            <span className="directory-subtitle">{directory.items} items</span>
          </div>
        </div>
        <div className="directory-meta">
          <div className="directory-actions">
            <button className="dir-action-btn" title="More options">
              <span>⋯</span>
            </button>
          </div>
          {directory.subDirectories && (
            <button
              className={`expand-btn ${
                expandedDirectories.has(directory.id) ? "expanded" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleDirectory(directory.id);
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M3 4.5L6 7.5L9 4.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {directory.subDirectories && expandedDirectories.has(directory.id) && (
        <div className="sub-directories">
          {directory.subDirectories.map((subDir) => (
            <div
              key={subDir.id}
              className={`sub-directory ${
                selectedDirectory === subDir.id ? "selected" : ""
              }`}
              onClick={() => onDirectoryClick(subDir)}
            >
              <div className="sub-directory-icon">
                <div className="album-icon small">
                  <div className="album-cover"></div>
                </div>
              </div>
              <div className="sub-directory-details">
                <span className="sub-directory-name">{subDir.name}</span>
                <span className="sub-directory-subtitle">
                  {subDir.items} items
                </span>
              </div>
              <span className="sub-directory-count">{subDir.items}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DirectoryItem;
