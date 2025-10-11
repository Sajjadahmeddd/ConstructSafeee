import { useState } from "react";
import Header from "@/components/Header";
import Scene from "@/components/3d/Scene";
import FloorInfo from "@/components/FloorInfo";
import FloorSelector from "@/components/FloorSelector";
import ActiveTagsPanel from "@/components/ActiveTagsPanel";
import HistoryDetailModal from "@/components/HistoryDetailModal";
import { Tag } from "@/types";
import { mockTags } from "@/hooks/useMockData";
import { useBuildingStore } from "@/stores/buildingStore";

const Index = () => {
  const [tags] = useState<Tag[]>(mockTags);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<Tag | undefined>();
  const { selectedFloor, setSelectedFloor } = useBuildingStore();

  const handleViewHistory = (tag: Tag) => {
    setSelectedTag(tag);
    setHistoryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="relative h-[calc(100vh-80px)] flex">
        {/* 3D Building View */}
        <div className="flex-1 relative">
          <Scene />
          <FloorInfo />
          
          {/* Floor Selector Dropdown */}
          <div className="absolute top-6 right-6 z-10">
            <FloorSelector 
              selectedFloor={selectedFloor || 2} 
              onFloorChange={setSelectedFloor} 
            />
          </div>
        </div>

        {/* Active Tags Panel - Right Side */}
        {selectedFloor && (
          <div className="w-96 bg-background border-l border-border p-6 overflow-y-auto">
            <ActiveTagsPanel 
              tags={tags.filter(t => t.floor === selectedFloor)} 
              onTrackTag={handleViewHistory} 
            />
          </div>
        )}
      </div>

      {selectedTag && (
        <HistoryDetailModal
          open={historyModalOpen}
          onOpenChange={setHistoryModalOpen}
          tag={selectedTag}
        />
      )}
    </div>
  );
};

export default Index;
