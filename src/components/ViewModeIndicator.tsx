import { useBuildingStore } from "@/stores/buildingStore";
import { Badge } from "@/components/ui/badge";
import { Building2, Map, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";

const ViewModeIndicator = () => {
  const { viewMode, selectedFloor } = useBuildingStore();

  const getViewInfo = () => {
    switch (viewMode) {
      case '3D_FULL':
        return {
          icon: Building2,
          label: '3D Building View',
          color: 'bg-blue-100 text-blue-800 border-blue-300',
        };
      case '2D_FLOOR':
        return {
          icon: Map,
          label: `Floor ${selectedFloor} Layout`,
          color: 'bg-green-100 text-green-800 border-green-300',
        };
      case 'TRANSITIONING':
        return {
          icon: RotateCcw,
          label: 'Switching Views...',
          color: 'bg-orange-100 text-orange-800 border-orange-300',
        };
      default:
        return {
          icon: Building2,
          label: 'Unknown View',
          color: 'bg-gray-100 text-gray-800 border-gray-300',
        };
    }
  };

  const { icon: Icon, label, color } = getViewInfo();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="absolute top-6 left-6 z-30"
    >
      <Badge variant="outline" className={`${color} flex items-center gap-2 px-3 py-1.5 text-sm font-medium`}>
        <Icon className={`w-4 h-4 ${viewMode === 'TRANSITIONING' ? 'animate-spin' : ''}`} />
        {label}
      </Badge>
    </motion.div>
  );
};

export default ViewModeIndicator;