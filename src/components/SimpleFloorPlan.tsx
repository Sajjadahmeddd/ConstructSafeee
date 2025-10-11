import { Card } from "@/components/ui/card";
import { useState } from "react";

interface SimpleFloorPlanProps {
  floor: number;
}

const SimpleFloorPlan = ({ floor }: SimpleFloorPlanProps) => {
  const [imageSrc, setImageSrc] = useState("/floor-plans/floor-plan.png");
  const [imageError, setImageError] = useState(false);

  const getFloorName = (floorNumber: number) => {
    const names = {
      1: "Ground Floor",
      2: "First Floor",
      3: "Second Floor", 
      4: "Third Floor"
    };
    return names[floorNumber as keyof typeof names] || `Floor ${floorNumber}`;
  };

  const handleImageError = () => {
    if (!imageError) {
      console.log('PNG not found, switching to SVG fallback');
      setImageSrc("/floor-plans/realistic-floor-plan.svg");
      setImageError(true);
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-white overflow-hidden">
      <img
        src={imageSrc}
        alt={`${getFloorName(floor)} Plan`}
        className="max-w-full max-h-full w-auto h-auto object-contain"
        onError={handleImageError}
      />
    </div>
  );
};

export default SimpleFloorPlan;