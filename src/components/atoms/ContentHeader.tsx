import React from "react";

interface ContentHeaderProps {
  selectedDirectory: string | null;
  directories: Array<{
    id: string;
    name: string;
    subDirectories?: Array<{ id: string; name: string }>;
  }>;
}

const ContentHeader: React.FC<ContentHeaderProps> = ({
  selectedDirectory,
  directories,
}) => {
  return (
    <div className="content-header">
      <div className="breadcrumb">
        <span className="breadcrumb-item active">All Photos</span>
        {selectedDirectory && (
          <>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item">
              {directories.find((d) => d.id === selectedDirectory)?.name ||
                directories
                  .flatMap((d) => d.subDirectories || [])
                  .find((sd) => sd.id === selectedDirectory)?.name}
            </span>
          </>
        )}
      </div>

      <div className="header-actions">
        <div className="sort-options">
          <select className="sort-select">
            <option>Newest First</option>
            <option>Oldest First</option>
            <option>Name A-Z</option>
            <option>Name Z-A</option>
            <option>Largest First</option>
          </select>
        </div>
        <button className="btn btn-secondary">
          <span className="btn-icon">📤</span>
          Upload
        </button>
        <button className="btn btn-primary">
          <span className="btn-icon">+</span>
          Create Album
        </button>
      </div>
    </div>
  );
};

export default ContentHeader;
