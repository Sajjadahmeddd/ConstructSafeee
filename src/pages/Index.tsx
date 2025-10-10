import { useState } from "react";
import Header from "@/components/Header";
import FloorSelector from "@/components/FloorSelector";
import FloorMap from "@/components/FloorMap";
import ActiveTagsPanel from "@/components/ActiveTagsPanel";
import TrackModal from "@/components/TrackModal";
import { Tag, TrackingFilter, HistoryPoint } from "@/types";
import { mockTags, generateMockHistory } from "@/hooks/useMockData";
import { toast } from "sonner";

const Index = () => {
  const [selectedFloor, setSelectedFloor] = useState(2);
  const [tags] = useState<Tag[]>(mockTags);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<Tag | undefined>();
  const [trackingData, setTrackingData] = useState<HistoryPoint[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentFilter, setCurrentFilter] = useState<TrackingFilter | null>(null);

  // Mock floor plan images - in production, these would come from API
  const getFloorImageUrl = (floor: number) => {
    return `https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop`;
  };

  const handleTrackTag = (tag: Tag) => {
    setSelectedTag(tag);
    setSelectedFloor(tag.floor);
    setTrackModalOpen(true);
  };

  const handleStartTracking = (filter: TrackingFilter) => {
    console.log('Starting tracking with filter:', filter);
    
    // In production, this would call API
    // const data = await fetch(`/api/history/${filter.tag_mac}?...`)
    const mockData = generateMockHistory(
      filter.tag_mac,
      filter.floor,
      filter.from_date,
      filter.to_date
    );
    
    setTrackingData(mockData);
    setCurrentFilter(filter);
    setSelectedFloor(filter.floor);
    setIsPlaying(true);
    
    const tag = tags.find(t => t.tag_mac === filter.tag_mac);
    toast.success(`Tracking ${tag?.name || 'employee'} on Floor ${filter.floor}`);
  };

  const handleStopTracking = () => {
    setIsPlaying(false);
    toast.info("Tracking paused");
  };

  const handleClearTracking = () => {
    setTrackingData([]);
    setIsPlaying(false);
    setCurrentFilter(null);
    toast.info("Tracking cleared");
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
              trackingData={trackingData}
              isPlaying={isPlaying}
              playbackSpeed={currentFilter?.playback_speed}
            />
          </div>

          <div>
            <ActiveTagsPanel tags={tags} onTrackTag={handleTrackTag} />
          </div>
        </div>
      </div>

      <TrackModal
        open={trackModalOpen}
        onOpenChange={setTrackModalOpen}
        selectedTag={selectedTag}
        tags={tags}
        onStartTracking={handleStartTracking}
        onStopTracking={handleStopTracking}
        onClearTracking={handleClearTracking}
        isPlaying={isPlaying}
      />
    </div>
  );
};

export default Index;
