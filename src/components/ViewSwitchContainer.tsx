import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBuildingStore } from "@/stores/buildingStore";
import Scene from "@/components/3d/Scene";
import SimpleFloorPlan from "@/components/SimpleFloorPlan";
import ViewModeIndicator from "@/components/ViewModeIndicator";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ViewSwitchContainerProps {
  children?: React.ReactNode;
}

const ViewSwitchContainer = ({ children }: ViewSwitchContainerProps) => {
  const { 
    viewMode, 
    selectedFloor, 
    switchTo3DView, 
    isTransitioning 
  } = useBuildingStore();

  const getFloorName = (floor: number) => {
    const names = {
      1: "Ground Floor",
      2: "First Floor", 
      3: "Second Floor",
      4: "Third Floor"
    };
    return names[floor as keyof typeof names] || `Floor ${floor}`;
  };

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* View Mode Indicator */}
      <ViewModeIndicator />
      
      <AnimatePresence mode="wait">
        {viewMode === '3D_FULL' && (
          <motion.div
            key="3d-full"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Scene />
          </motion.div>
        )}

        {viewMode === '2D_FLOOR' && selectedFloor && (
          <motion.div
            key="2d-floor"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute inset-0 bg-background"
          >
            {/* 2D Floor Plan View - Full Screen */}
            <div className="w-full h-full">
              <SimpleFloorPlan floor={selectedFloor} />
            </div>

            {/* Minimized 3D View in Top-Left Corner */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.3 }}
              className="absolute top-4 left-4 z-20"
            >
              <Card className="w-64 h-48 cursor-pointer hover:shadow-lg transition-shadow overflow-hidden">
                <div 
                  onClick={switchTo3DView}
                  className="relative w-full h-full group"
                >
                  {/* Mini 3D Scene */}
                  <div className="w-full h-full transform scale-75 origin-center pointer-events-none">
                    <Scene />
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="bg-white/90 px-3 py-1.5 rounded-lg text-sm font-medium text-gray-800 opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to expand 3D view
                    </div>
                  </div>
                  
                  {/* Corner label */}
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                    3D View
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}

        {viewMode === 'TRANSITIONING' && (
          <motion.div
            key="transitioning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-40"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full mx-auto mb-4"
              />
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-muted-foreground font-medium"
              >
                Switching views...
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Mode Indicator */}
      <ViewModeIndicator />

      {children}
    </div>
  );
};

export default ViewSwitchContainer;