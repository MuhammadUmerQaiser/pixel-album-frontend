import React from "react";
import NavigationSection from "./NavigationSection";
import DirectoriesSection from "./DirectoriesSection";
import TagsSection from "./TagsSection";
import StorageSection from "./StorageSection";

interface Directory {
  id: string;
  name: string;
  type: "folder" | "album";
  items: number;
  subDirectories?: Directory[];
}

interface SidebarProps {
  directories: Directory[];
  selectedDirectory: string | null;
  expandedDirectories: Set<string>;
  onDirectoryClick: (directory: Directory) => void;
  onToggleDirectory: (directoryId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  directories,
  selectedDirectory,
  expandedDirectories,
  onDirectoryClick,
  onToggleDirectory,
}) => {
  return (
    <nav className="sidebar">
      <NavigationSection />
      <DirectoriesSection
        directories={directories}
        selectedDirectory={selectedDirectory}
        expandedDirectories={expandedDirectories}
        onDirectoryClick={onDirectoryClick}
        onToggleDirectory={onToggleDirectory}
      />
      <TagsSection />
      <StorageSection />
    </nav>
  );
};

export default Sidebar;
