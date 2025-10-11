import { create } from 'zustand';

export type ViewMode = '3D_FULL' | '2D_FLOOR' | 'TRANSITIONING';

interface BuildingState {
  selectedFloor: number | null;
  hoveredFloor: number | null;
  viewMode: ViewMode;
  isTransitioning: boolean;
  setSelectedFloor: (floor: number | null) => void;
  setHoveredFloor: (floor: number | null) => void;
  setViewMode: (mode: ViewMode) => void;
  setTransitioning: (transitioning: boolean) => void;
  switchTo3DView: () => void;
  switchToFloorView: (floor: number) => void;
}

export const useBuildingStore = create<BuildingState>((set, get) => ({
  selectedFloor: 2, // Default to Ground Floor
  hoveredFloor: null,
  viewMode: '3D_FULL',
  isTransitioning: false,
  setSelectedFloor: (floor) => set({ selectedFloor: floor }),
  setHoveredFloor: (floor) => set({ hoveredFloor: floor }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setTransitioning: (transitioning) => set({ isTransitioning: transitioning }),
  switchTo3DView: () => {
    const { isTransitioning } = get();
    if (isTransitioning) return;
    
    set({ isTransitioning: true, viewMode: 'TRANSITIONING' });
    setTimeout(() => {
      set({ viewMode: '3D_FULL', isTransitioning: false });
    }, 300);
  },
  switchToFloorView: (floor: number) => {
    const { isTransitioning } = get();
    if (isTransitioning) return;
    
    set({ 
      isTransitioning: true, 
      viewMode: 'TRANSITIONING',
      selectedFloor: floor 
    });
    setTimeout(() => {
      set({ viewMode: '2D_FLOOR', isTransitioning: false });
    }, 300);
  },
}));
