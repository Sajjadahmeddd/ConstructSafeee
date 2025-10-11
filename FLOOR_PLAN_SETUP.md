# Adding Your Floor Plan Images

## How to Add Your Floor Plan Image

1. **Save your floor plan image** to the `public/floor-plans/` directory
2. **Supported formats**: PNG, JPG, SVG (recommended for best quality)
3. **Recommended naming**: 
   - `floor-1.png` (or .jpg, .svg)
   - `floor-2.png`
   - `floor-3.png`
   - etc.

## To Use Your Image:

1. **Copy your floor plan image** to: `public/floor-plans/your-floor-plan.png`

2. **Update the image path** in `src/components/ImageFloorPlan.tsx`:

```typescript
const floorPlanImages = {
  1: "/floor-plans/your-floor-plan.png", // Replace with your image
  2: "/floor-plans/your-floor-plan.png", // Add different floors as needed
  3: "/floor-plans/floor-3.png",
  4: "/floor-plans/floor-4.png",
};
```

## Current Setup:
- Currently using a placeholder SVG that matches your floor layout
- The component includes zoom, pan, and navigation controls
- Automatically handles loading states and error fallbacks

## Features Available:
- ✅ Zoom in/out with mouse wheel or buttons
- ✅ Pan/drag when zoomed in
- ✅ Reset view button
- ✅ Loading states
- ✅ Error handling with fallback
- ✅ Responsive design

## Next Steps:
1. Replace the SVG with your actual floor plan image
2. Add multiple floor images for different floors
3. The system will automatically use your images in the 2D view mode

Your floor plan image from the attachment shows a professional layout - just save it as a PNG/JPG file in the `public/floor-plans/` directory and update the path!