import { useState } from "react";
import Header from "@/components/Header";
import FloorSelector from "@/components/FloorSelector";
import FloorMap from "@/components/FloorMap";
import ActiveTagsPanel from "@/components/ActiveTagsPanel";
import HistoryDetailModal from "@/components/HistoryDetailModal";
import { Tag } from "@/types";
import { mockTags } from "@/hooks/useMockData";
import floorPlanImage from "@/assets/floor-plan.png";

const Index = () => {
  const [selectedFloor, setSelectedFloor] = useState(2);
  const [tags] = useState<Tag[]>(mockTags);
  const [historyModalOpen, setHistoryModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<Tag | undefined>();

  // Floor plan image for all floors
  const getFloorImageUrl = (floor: number) => {
    return floorPlanImage;
  };

  const handleViewHistory = (tag: Tag) => {
    setSelectedTag(tag);
    setHistoryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <FloorSelector selectedFloor={selectedFloor} onFloorChange={setSelectedFloor} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <FloorMap
              floor={selectedFloor}
              imageUrl={getFloorImageUrl(selectedFloor)}
              trackingData={[]}
              isPlaying={false}
            />
          </div>

          <div>
            <ActiveTagsPanel 
              tags={tags.filter(t => t.floor === selectedFloor)} 
              onTrackTag={handleViewHistory} 
            />
          </div>
        </div>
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
