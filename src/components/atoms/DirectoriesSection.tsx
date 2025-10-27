import React from "react";
import DirectoryItem from "./DirectoryItem";

interface Directory {
  id: string;
  name: string;
  type: "folder" | "album";
  items: number;
  subDirectories?: Directory[];
}

interface DirectoriesSectionProps {
  directories: Directory[];
  selectedDirectory: string | null;
  expandedDirectories: Set<string>;
  onDirectoryClick: (directory: Directory) => void;
  onToggleDirectory: (directoryId: string) => void;
}

const DirectoriesSection: React.FC<DirectoriesSectionProps> = ({
  directories,
  selectedDirectory,
  expandedDirectories,
  onDirectoryClick,
  onToggleDirectory,
}) => {
  return (
    <div className="sidebar-section">
      <div className="section-header">
        <h3>DIRECTORIES</h3>
        <div className="section-actions">
          <button className="section-action-btn" title="New Folder">
            <span className="action-icon">+</span>
          </button>
          <button className="section-action-btn" title="More Options">
            <span className="action-icon">⋯</span>
          </button>
        </div>
      </div>

      <div className="directory-search">
        <input type="text" placeholder="Search directories..." />
        <span className="search-directory-icon">🔍</span>
      </div>

      <div className="directories-list">
        {directories.map((directory) => (
          <DirectoryItem
            key={directory.id}
            directory={directory}
            selectedDirectory={selectedDirectory}
            expandedDirectories={expandedDirectories}
            onDirectoryClick={onDirectoryClick}
            onToggleDirectory={onToggleDirectory}
          />
        ))}
      </div>

      <div className="directory-footer">
        <button className="add-directory-btn">
          <span className="add-icon">+</span>
          <span>Create New Directory</span>
        </button>
      </div>
    </div>
  );
};

export default DirectoriesSection;
