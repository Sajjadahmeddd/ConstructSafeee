import { useEffect } from 'react';
import { useBuildingStore } from '@/stores/buildingStore';

export const useKeyboardNavigation = () => {
  const { viewMode, switchTo3DView, switchToFloorView, selectedFloor } = useBuildingStore();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent default behavior when typing in inputs
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (event.key) {
        case 'Escape':
          if (viewMode === '2D_FLOOR') {
            switchTo3DView();
          }
          break;
        
        case 'Enter':
        case 'Space':
          if (viewMode === '3D_FULL' && selectedFloor) {
            event.preventDefault();
            switchToFloorView(selectedFloor);
          }
          break;

        case '1':
        case '2':
        case '3':
        case '4':
        case '5':
        case '6':
        case '7':
        case '8':
        case '9':
          const floor = parseInt(event.key);
          if (floor >= 1 && floor <= 10) {
            event.preventDefault();
            switchToFloorView(floor);
          }
          break;

        case 'b':
        case 'B':
          if (viewMode === '2D_FLOOR') {
            event.preventDefault();
            switchTo3DView();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, selectedFloor, switchTo3DView, switchToFloorView]);
};