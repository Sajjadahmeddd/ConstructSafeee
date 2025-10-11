import { useState } from "react";
import Header from "@/components/Header";
import ViewSwitchContainer from "@/components/ViewSwitchContainer";
import FloorInfo from "@/components/FloorInfo";
import FloorSelector from "@/components/FloorSelector";
import ActiveTagsPanel from "@/components/ActiveTagsPanel";
import HistoryDetailModal from "@/components/HistoryDetailModal";
import KeyboardShortcuts from "@/components/KeyboardShortcuts";
import { Tag } from "@/types";
import { mockTags } from "@/hooks/useMockData";
import { useBuildingStore } from "@/stores/buildingStore";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";

const Index = () => {
  const [tags] = useState<Tag[]>(mockTags);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<Tag | undefined>();
  const { selectedFloor, setSelectedFloor, viewMode } = useBuildingStore();
  
  // Enable keyboard navigation
  useKeyboardNavigation();

  const handleViewHistory = (tag: Tag) => {
    setSelectedTag(tag);
    setHistoryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="relative h-[calc(100vh-80px)] flex">
        {/* Main View Area with Dynamic Switching */}
        <div className="flex-1 relative">
          <ViewSwitchContainer>
            {/* Floor Info - Only show in 3D view */}
            {viewMode === '3D_FULL' && <FloorInfo />}
            
            {/* Floor Selector - Always visible */}
            <div className="absolute top-6 right-6 z-30">
              <FloorSelector 
                selectedFloor={selectedFloor || 2} 
                onFloorChange={setSelectedFloor} 
              />
            </div>
          </ViewSwitchContainer>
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
