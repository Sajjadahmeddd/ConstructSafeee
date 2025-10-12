import { useBuildingStore } from '@/stores/buildingStore';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Map } from 'lucide-react';

const FLOOR_NAMES: Record<number, string> = {
  1: "Basement",
  2: "Ground Floor",
  3: "Floor 1",
  4: "Floor 2",
  5: "Floor 3",
  6: "Floor 4",
  7: "Floor 5",
  8: "Floor 6",
  9: "Floor 7",
  10: "Floor 8",
};

const FloorInfo = () => {
  const { selectedFloor, hoveredFloor, switchToFloorView } = useBuildingStore();
  const displayFloor = hoveredFloor || selectedFloor;

  if (!displayFloor) return null;

  const handleViewFloorPlan = () => {
    if (selectedFloor) {
      switchToFloorView(selectedFloor);
    }
  };

  return (
    <Card className="absolute top-6 left-6 p-4 bg-card/90 backdrop-blur-sm border-primary/20 z-10">
      <div className="space-y-3">
        <div className="text-sm text-muted-foreground">
          {hoveredFloor ? 'Hovering' : 'Selected'}
        </div>
        <div className="text-2xl font-bold text-primary">
          {FLOOR_NAMES[displayFloor]}
        </div>
        {selectedFloor && !hoveredFloor && (
          <Button 
            onClick={handleViewFloorPlan}
            size="sm"
            className="w-full"
          >
            <Map className="w-4 h-4 mr-2" />
            View Floor Plan
          </Button>
        )}
        {!selectedFloor && (
          <div className="text-xs text-muted-foreground">
            Click to select floor
          </div>
        )}
      </div>
    </Card>
  );
};

export default FloorInfo;
