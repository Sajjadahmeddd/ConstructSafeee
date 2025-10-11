import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Layers, Map, Building2 } from "lucide-react";
import { useBuildingStore } from "@/stores/buildingStore";

interface FloorSelectorProps {
  selectedFloor: number;
  onFloorChange: (floor: number) => void;
}

const FLOORS = [
  { id: 1, name: "Basement" },
  { id: 2, name: "Ground Floor" },
  { id: 3, name: "Floor 1" },
  { id: 4, name: "Floor 2" },
  { id: 5, name: "Floor 3" },
  { id: 6, name: "Floor 4" },
  { id: 7, name: "Floor 5" },
  { id: 8, name: "Floor 6" },
  { id: 9, name: "Floor 7" },
  { id: 10, name: "Floor 8" },
];

const FloorSelector = ({ selectedFloor, onFloorChange }: FloorSelectorProps) => {
  const { viewMode, switchToFloorView, switchTo3DView, isTransitioning } = useBuildingStore();

  const handleFloorChange = (val: string) => {
    const floor = parseInt(val);
    onFloorChange(floor);
  };

  const handleViewFloorPlan = () => {
    if (selectedFloor) {
      switchToFloorView(selectedFloor);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <Layers className="h-5 w-5 text-muted-foreground" />
      <Select 
        value={selectedFloor.toString()} 
        onValueChange={handleFloorChange}
        disabled={isTransitioning}
      >
        <SelectTrigger className="w-48 bg-secondary border-border">
          <SelectValue placeholder="Select floor" />
        </SelectTrigger>
        <SelectContent className="bg-popover border-border z-50">
          {FLOORS.map((floor) => (
            <SelectItem key={floor.id} value={floor.id.toString()}>
              {floor.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {viewMode === '3D_FULL' && selectedFloor && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleViewFloorPlan}
          disabled={isTransitioning}
          className="flex items-center gap-2 bg-secondary hover:bg-secondary/80"
        >
          <Map className="w-4 h-4" />
          View Floor Plan
        </Button>
      )}
      
      {viewMode === '2D_FLOOR' && (
        <Button
          variant="outline"
          size="sm"
          onClick={switchTo3DView}
          disabled={isTransitioning}
          className="flex items-center gap-2 bg-secondary hover:bg-secondary/80"
        >
          <Building2 className="w-4 h-4" />
          3D View
        </Button>
      )}
    </div>
  );
};

export default FloorSelector;
