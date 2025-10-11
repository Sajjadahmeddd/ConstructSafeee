import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Room {
  id: string;
  name: string;
  x: number; // percentage
  y: number; // percentage  
  width: number; // percentage
  height: number; // percentage
  color: string;
}

interface FloorPlan2DProps {
  floor: number;
  onRoomClick?: (roomId: string) => void;
}

const FloorPlan2D = ({ floor, onRoomClick }: FloorPlan2DProps) => {
  // Mock floor plan data based on the image you provided
  const getFloorLayout = (floorNumber: number): Room[] => {
    // This represents the layout from your floor plan image
    if (floorNumber === 2) { // Ground floor layout
      return [
        {
          id: 'reception',
          name: 'RECEPTION',
          x: 5,
          y: 5,
          width: 40,
          height: 25,
          color: 'bg-amber-100 border-amber-300'
        },
        {
          id: 'store1',
          name: 'STORE ROOM 1',
          x: 50,
          y: 5,
          width: 20,
          height: 12,
          color: 'bg-slate-100 border-slate-300'
        },
        {
          id: 'store2',
          name: 'STORE ROOM 2',
          x: 50,
          y: 20,
          width: 20,
          height: 12,
          color: 'bg-slate-100 border-slate-300'
        },
        {
          id: 'manager',
          name: 'MANAGER',
          x: 5,
          y: 35,
          width: 25,
          height: 20,
          color: 'bg-blue-100 border-blue-300'
        },
        {
          id: 'working',
          name: 'WORKING AREA',
          x: 5,
          y: 58,
          width: 40,
          height: 18,
          color: 'bg-green-100 border-green-300'
        },
        {
          id: 'production',
          name: 'PRODUCTION ROOM',
          x: 50,
          y: 35,
          width: 25,
          height: 30,
          color: 'bg-purple-100 border-purple-300'
        },
        {
          id: 'dining',
          name: 'DINING',
          x: 5,
          y: 79,
          width: 70,
          height: 18,
          color: 'bg-orange-100 border-orange-300'
        }
      ];
    }
    
    // Default layout for other floors
    return [
      {
        id: 'room1',
        name: `Room 1 - Floor ${floorNumber}`,
        x: 10,
        y: 10,
        width: 35,
        height: 35,
        color: 'bg-blue-100 border-blue-300'
      },
      {
        id: 'room2',
        name: `Room 2 - Floor ${floorNumber}`,
        x: 55,
        y: 10,
        width: 35,
        height: 35,
        color: 'bg-green-100 border-green-300'
      },
      {
        id: 'room3',
        name: `Room 3 - Floor ${floorNumber}`,
        x: 10,
        y: 55,
        width: 35,
        height: 35,
        color: 'bg-purple-100 border-purple-300'
      },
      {
        id: 'room4',
        name: `Room 4 - Floor ${floorNumber}`,
        x: 55,
        y: 55,
        width: 35,
        height: 35,
        color: 'bg-orange-100 border-orange-300'
      }
    ];
  };

  const rooms = getFloorLayout(floor);

  const handleRoomClick = (roomId: string) => {
    onRoomClick?.(roomId);
  };

  return (
    <div className="w-full h-full bg-gray-50 rounded-lg overflow-hidden relative">
      {/* Floor Grid Background */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="grid"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 5 0 L 0 0 0 5"
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="0.2"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>

      {/* Rooms */}
      <div className="relative w-full h-full">
        {rooms.map((room) => (
          <div
            key={room.id}
            className={`
              absolute border-2 rounded-lg cursor-pointer transition-all duration-200
              hover:scale-105 hover:shadow-lg hover:z-10 group
              ${room.color}
            `}
            style={{
              left: `${room.x}%`,
              top: `${room.y}%`,
              width: `${room.width}%`,
              height: `${room.height}%`,
            }}
            onClick={() => handleRoomClick(room.id)}
          >
            {/* Room Content */}
            <div className="w-full h-full p-2 flex flex-col items-center justify-center">
              {/* Room Name */}
              <Badge 
                variant="secondary" 
                className="text-xs font-medium bg-white/80 text-gray-700 mb-2"
              >
                {room.name}
              </Badge>
              
              {/* Room Icon/Visualization */}
              <div className="flex-1 flex items-center justify-center">
                {room.name.includes('RECEPTION') && (
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-4 bg-gray-600 rounded"></div>
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                  </div>
                )}
                {room.name.includes('STORE') && (
                  <div className="grid grid-cols-2 gap-1">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-gray-500 rounded"></div>
                    ))}
                  </div>
                )}
                {room.name.includes('WORKING') && (
                  <div className="grid grid-cols-4 gap-1">
                    {[...Array(8)].map((_, i) => (
                      <div key={i} className="w-2 h-1.5 bg-gray-600 rounded"></div>
                    ))}
                  </div>
                )}
                {room.name.includes('PRODUCTION') && (
                  <div className="flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-gray-600 rounded"></div>
                  </div>
                )}
                {room.name.includes('DINING') && (
                  <div className="w-6 h-4 bg-gray-600 rounded-lg"></div>
                )}
                {room.name.includes('MANAGER') && (
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-4 h-3 bg-gray-600 rounded"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  </div>
                )}
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Floor Label */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm">
        <h3 className="font-semibold text-sm text-gray-800">
          Floor {floor} Layout
        </h3>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-sm">
        <h4 className="font-medium text-xs text-gray-800 mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber-100 border border-amber-300 rounded"></div>
            <span>Reception</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
            <span>Work Area</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-slate-100 border border-slate-300 rounded"></div>
            <span>Storage</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloorPlan2D;