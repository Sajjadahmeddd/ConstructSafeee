import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ZoomIn, ZoomOut, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageFloorPlanProps {
  floor: number;
  onRoomClick?: (roomId: string) => void;
}

const ImageFloorPlan = ({ floor, onRoomClick }: ImageFloorPlanProps) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  // Floor plan images mapping
  const floorPlanImages = {
    1: "/floor-plans/ground-floor.svg", // SVG floor plan
    2: "/floor-plans/ground-floor.svg", // Using the same for now  
    3: "/floor-plans/ground-floor.svg",
    4: "/floor-plans/ground-floor.svg",
  };

  const getFloorName = (floorNumber: number) => {
    const names = {
      1: "Ground Floor",
      2: "First Floor",
      3: "Second Floor", 
      4: "Third Floor"
    };
    return names[floorNumber as keyof typeof names] || `Floor ${floorNumber}`;
  };

  const handleZoomIn = () => {
    setScale(prev => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev / 1.2, 0.5));
  };

  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Reset position when scale changes to 1
  useEffect(() => {
    if (scale <= 1) {
      setPosition({ x: 0, y: 0 });
    }
  }, [scale]);

  // Handle wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale(prev => Math.min(Math.max(prev * delta, 0.5), 3));
  };

  const imageUrl = floorPlanImages[floor as keyof typeof floorPlanImages] || floorPlanImages[2];

  return (
    <div className="w-full h-full bg-gray-50 rounded-lg overflow-hidden relative">
      {/* Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-sm flex flex-col gap-1">
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomIn}
            className="w-8 h-8 p-0"
          >
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleZoomOut}
            className="w-8 h-8 p-0"
          >
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="w-8 h-8 p-0"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
        
        {/* Scale indicator */}
        <div className="bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 shadow-sm text-xs font-medium">
          {Math.round(scale * 100)}%
        </div>
      </div>

      {/* Floor Label */}
      <div className="absolute top-4 left-4 z-20 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-sm">
        <h3 className="font-semibold text-sm text-gray-800">
          {getFloorName(floor)}
        </h3>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-sm">
        <div className="text-xs text-gray-600 space-y-1">
          <p>• Scroll to zoom</p>
          <p>• Drag to pan (when zoomed)</p>
          <p>• Use controls to navigate</p>
        </div>
      </div>

      {/* Main Image Container */}
      <div
        ref={containerRef}
        className="w-full h-full flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{ cursor: scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
      >
        <div
          className="transition-transform duration-200 ease-out"
          style={{
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          }}
        >
          <img
            ref={imageRef}
            src={imageUrl}
            alt={`${getFloorName(floor)} Plan`}
            className="max-w-full max-h-full object-contain select-none"
            draggable={false}
            onError={(e) => {
              console.error('Floor plan image failed to load:', imageUrl);
              // Fallback to a placeholder
              e.currentTarget.src = `data:image/svg+xml;base64,${btoa(`
                <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
                  <rect width="100%" height="100%" fill="#f3f4f6"/>
                  <text x="50%" y="50%" text-anchor="middle" dy=".3em" 
                        font-family="Arial, sans-serif" font-size="24" fill="#6b7280">
                    Floor Plan Image
                  </text>
                  <text x="50%" y="60%" text-anchor="middle" dy=".3em" 
                        font-family="Arial, sans-serif" font-size="16" fill="#9ca3af">
                    ${getFloorName(floor)}
                  </text>
                </svg>
              `)}`;
            }}
          />
        </div>
      </div>

      {/* Loading state overlay */}
      <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
        <div className="text-gray-500 text-center">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-gray-500 rounded-full animate-spin mx-auto mb-2"></div>
          <p className="text-sm">Loading floor plan...</p>
        </div>
      </div>
    </div>
  );
};

export default ImageFloorPlan;