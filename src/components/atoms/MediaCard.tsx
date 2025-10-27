import React from "react";

interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  title: string;
  size: string;
  date: string;
}

interface MediaCardProps {
  media: MediaItem;
  onMediaClick: (media: MediaItem) => void;
}

const MediaCard: React.FC<MediaCardProps> = ({ media, onMediaClick }) => {
  return (
    <div className="media-card" onClick={() => onMediaClick(media)}>
      <div className="media-thumbnail">
        <img src={media.url} alt={media.title} />
        {media.type === "video" && <div className="video-badge">▶</div>}
        <div className="media-overlay">
          <div className="media-actions">
            <button className="action-btn favorite">❤️</button>
            <button className="action-btn download">⬇️</button>
            <button className="action-btn more">⋯</button>
          </div>
        </div>
      </div>
      <div className="media-info">
        <h4 className="media-title">{media.title}</h4>
        <div className="media-meta">
          <span className="media-type">{media.type}</span>
          <span>•</span>
          <span>{media.size}</span>
          <span>•</span>
          <span>{media.date}</span>
        </div>
      </div>
    </div>
  );
};

export default MediaCard;
