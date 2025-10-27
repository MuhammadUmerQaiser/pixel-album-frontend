import React from "react";
import ContentHeader from "./ContentHeader";
import StatsCards from "./StatsCards";
import QuickActions from "./QuickActions";
import MediaGrid from "./MediaGrid";

interface Directory {
  id: string;
  name: string;
  subDirectories?: Array<{ id: string; name: string }>;
}

interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  title: string;
  size: string;
  date: string;
}

interface MainContentProps {
  selectedDirectory: string | null;
  directories: Directory[];
  mediaItems: MediaItem[];
  onMediaClick: (media: MediaItem) => void;
}

const MainContent: React.FC<MainContentProps> = ({
  selectedDirectory,
  directories,
  mediaItems,
  onMediaClick,
}) => {
  return (
    <main className="main-content">
      <ContentHeader
        selectedDirectory={selectedDirectory}
        directories={directories}
      />
      <StatsCards />
      <QuickActions />
      <MediaGrid mediaItems={mediaItems} onMediaClick={onMediaClick} />
    </main>
  );
};

export default MainContent;
