import React from "react";
import MediaCard from "./MediaCard";

interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  title: string;
  size: string;
  date: string;
}

interface MediaGridProps {
  mediaItems: MediaItem[];
  onMediaClick: (media: MediaItem) => void;
}

const MediaGrid: React.FC<MediaGridProps> = ({ mediaItems, onMediaClick }) => {
  return (
    <div className="media-section">
      <div className="section-title">
        <h2>Recent Uploads</h2>
        <div className="view-options">
          <button className="view-option active">Grid</button>
          <button className="view-option">List</button>
          <button className="view-option">Masonry</button>
        </div>
      </div>

      <div className="media-grid">
        {mediaItems.map((media) => (
          <MediaCard key={media.id} media={media} onMediaClick={onMediaClick} />
        ))}
      </div>

      <div className="load-more">
        <button className="load-more-btn">Load More</button>
      </div>
    </div>
  );
};

export default MediaGrid;
