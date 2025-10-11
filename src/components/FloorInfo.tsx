import { useBuildingStore } from '@/stores/buildingStore';
import { Card } from './ui/card';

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
  const { selectedFloor, hoveredFloor } = useBuildingStore();
  const displayFloor = hoveredFloor || selectedFloor;

  if (!displayFloor) return null;

  return (
    <Card className="absolute top-6 left-6 p-4 bg-card/90 backdrop-blur-sm border-primary/20 z-10">
      <div className="space-y-2">
        <div className="text-sm text-muted-foreground">
          {hoveredFloor ? 'Hovering' : 'Selected'}
        </div>
        <div className="text-2xl font-bold text-primary">
          {FLOOR_NAMES[displayFloor]}
        </div>
        <div className="text-xs text-muted-foreground">
          Click to view employee tags
        </div>
      </div>
    </Card>
  );
};

export default FloorInfo;
