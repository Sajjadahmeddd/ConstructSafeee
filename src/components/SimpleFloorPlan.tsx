import constructionFloorPlan from "@/assets/construction-floor-plan.png";

interface SimpleFloorPlanProps {
  floor: number;
}

const SimpleFloorPlan = ({ floor }: SimpleFloorPlanProps) => {
  const getFloorName = (floorNumber: number) => {
    const names = {
      1: "Basement",
      2: "Ground Floor",
      3: "Floor 1", 
      4: "Floor 2",
      5: "Floor 3",
      6: "Floor 4",
      7: "Floor 5",
      8: "Floor 6",
      9: "Floor 7",
      10: "Floor 8"
    };
    return names[floorNumber as keyof typeof names] || `Floor ${floorNumber}`;
  };

  return (
    <div className="w-full h-full flex items-center justify-center bg-background overflow-hidden">
      <img
        src={constructionFloorPlan}
        alt={`${getFloorName(floor)} Plan`}
        className="max-w-full max-h-full w-auto h-auto object-contain"
        style={{ imageRendering: 'auto' }}
      />
    </div>
  );
};

export default SimpleFloorPlan;
