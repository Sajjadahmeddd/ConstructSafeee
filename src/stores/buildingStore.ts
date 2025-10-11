import { create } from 'zustand';

interface BuildingState {
  selectedFloor: number | null;
  hoveredFloor: number | null;
  setSelectedFloor: (floor: number | null) => void;
  setHoveredFloor: (floor: number | null) => void;
}

export const useBuildingStore = create<BuildingState>((set) => ({
  selectedFloor: 2, // Default to Ground Floor
  hoveredFloor: null,
  setSelectedFloor: (floor) => set({ selectedFloor: floor }),
  setHoveredFloor: (floor) => set({ hoveredFloor: floor }),
}));
