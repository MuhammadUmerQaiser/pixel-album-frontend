import React, { useState } from "react";
import "@/styles/dashboard.css";
import Header from "@/components/atoms/Header";
import Sidebar from "@/components/atoms/Sidebar";
import MainContent from "@/components/atoms/MainContent";
import MediaViewer from "@/components/atoms/MediaViewer";

interface Directory {
  id: string;
  name: string;
  type: "folder" | "album";
  items: number;
  subDirectories?: Directory[];
}

interface MediaItem {
  id: string;
  type: "image" | "video";
  url: string;
  title: string;
  size: string;
  date: string;
}

const DashboardScreen: React.FC = () => {
  const [directories, setDirectories] = useState<Directory[]>([
    {
      id: "1",
      name: "Vacation 2024",
      type: "folder",
      items: 24,
      subDirectories: [
        { id: "1-1", name: "Beach", type: "album", items: 12 },
        { id: "1-2", name: "Mountains", type: "album", items: 8 },
        { id: "1-3", name: "City", type: "album", items: 4 },
      ],
    },
    {
      id: "2",
      name: "Family Photos",
      type: "folder",
      items: 156,
      subDirectories: [
        { id: "2-1", name: "Birthdays", type: "album", items: 45 },
        { id: "2-2", name: "Wedding", type: "album", items: 120 },
      ],
    },
    {
      id: "3",
      name: "Nature Shots",
      type: "folder",
      items: 89,
      subDirectories: [
        { id: "3-1", name: "Wildlife", type: "album", items: 34 },
        { id: "3-2", name: "Landscapes", type: "album", items: 55 },
      ],
    },
    {
      id: "4",
      name: "Personal Projects",
      type: "folder",
      items: 67,
    },
    {
      id: "5",
      name: "Travel Diary",
      type: "folder",
      items: 203,
    },
  ]);

  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    {
      id: "1",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "Sunset Beach",
      size: "2.4 MB",
      date: "2024-03-15",
    },
    {
      id: "2",
      type: "video",
      url: "/src/assets/image1.jpg",
      title: "Mountain Hike",
      size: "15.7 MB",
      date: "2024-03-14",
    },
    {
      id: "3",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "City Lights",
      size: "3.1 MB",
      date: "2024-03-13",
    },
    {
      id: "4",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "Forest Trail",
      size: "2.8 MB",
      date: "2024-03-12",
    },
    {
      id: "5",
      type: "video",
      url: "/src/assets/image1.jpg",
      title: "Ocean Waves",
      size: "24.3 MB",
      date: "2024-03-11",
    },
    {
      id: "6",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "Morning Dew",
      size: "1.9 MB",
      date: "2024-03-10",
    },
    {
      id: "7",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "Urban Art",
      size: "3.5 MB",
      date: "2024-03-09",
    },
    {
      id: "8",
      type: "video",
      url: "/src/assets/image1.jpg",
      title: "Wildlife",
      size: "18.2 MB",
      date: "2024-03-08",
    },
    {
      id: "9",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "Golden Hour",
      size: "2.1 MB",
      date: "2024-03-07",
    },
    {
      id: "10",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "Snow Peaks",
      size: "4.2 MB",
      date: "2024-03-06",
    },
    {
      id: "11",
      type: "video",
      url: "/src/assets/image1.jpg",
      title: "Waterfall",
      size: "32.7 MB",
      date: "2024-03-05",
    },
    {
      id: "12",
      type: "image",
      url: "/src/assets/image1.jpg",
      title: "Desert Safari",
      size: "3.8 MB",
      date: "2024-03-04",
    },
  ]);

  const [selectedDirectory, setSelectedDirectory] = useState<string | null>(
    null
  );
  const [expandedDirectories, setExpandedDirectories] = useState<Set<string>>(
    new Set(["1", "2", "3"])
  );
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

  const toggleDirectory = (directoryId: string) => {
    const newExpanded = new Set(expandedDirectories);
    if (newExpanded.has(directoryId)) {
      newExpanded.delete(directoryId);
    } else {
      newExpanded.add(directoryId);
    }
    setExpandedDirectories(newExpanded);
  };

  const handleDirectoryClick = (directory: Directory) => {
    setSelectedDirectory(directory.id);
  };

  const handleMediaClick = (media: MediaItem) => {
    setSelectedMedia(media);
  };

  const closeMediaViewer = () => {
    setSelectedMedia(null);
    // this will be going to comment out
    setDirectories(directories);
    setMediaItems(mediaItems);
  };

  return (
    <div className="dashboard-container">
      <Header />

      <div className="dashboard-content">
        <Sidebar
          directories={directories}
          selectedDirectory={selectedDirectory}
          expandedDirectories={expandedDirectories}
          onDirectoryClick={handleDirectoryClick}
          onToggleDirectory={toggleDirectory}
        />

        <MainContent
          selectedDirectory={selectedDirectory}
          directories={directories}
          mediaItems={mediaItems}
          onMediaClick={handleMediaClick}
        />
      </div>

      <MediaViewer selectedMedia={selectedMedia} onClose={closeMediaViewer} />
    </div>
  );
};

export default DashboardScreen;
