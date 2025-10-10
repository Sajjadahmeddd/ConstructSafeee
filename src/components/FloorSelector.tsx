import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layers } from "lucide-react";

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
  return (
    <div className="flex items-center gap-3">
      <Layers className="h-5 w-5 text-muted-foreground" />
      <Select value={selectedFloor.toString()} onValueChange={(val) => onFloorChange(parseInt(val))}>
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
    </div>
  );
};

export default FloorSelector;
