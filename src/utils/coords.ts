/**
 * Maps normalized world coordinates (0-1) to image pixel coordinates
 */
export const worldToPixel = (
  x: number,
  y: number,
  imgWidth: number,
  imgHeight: number
): { px: number; py: number } => {
  const px = Math.round(x * imgWidth);
  // Invert Y axis (0,0 at top-left in canvas)
  const py = Math.round((1 - y) * imgHeight);
  
  return { px, py };
};

/**
 * Clamps pixel coordinates to image boundaries
 */
export const clampToImage = (
  px: number,
  py: number,
  imgWidth: number,
  imgHeight: number
): { px: number; py: number } => {
  return {
    px: Math.max(0, Math.min(imgWidth - 1, px)),
    py: Math.max(0, Math.min(imgHeight - 1, py))
  };
};

/**
 * Maps world coordinates to pixel coordinates with clamping
 */
export const mapAndClamp = (
  x: number,
  y: number,
  imgWidth: number,
  imgHeight: number
): { px: number; py: number } => {
  const { px, py } = worldToPixel(x, y, imgWidth, imgHeight);
  return clampToImage(px, py, imgWidth, imgHeight);
};
