import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { HistoryPoint } from "@/types";
import { mapAndClamp } from "@/utils/coords";

interface FloorMapProps {
  floor: number;
  imageUrl: string;
  trackingData?: HistoryPoint[];
  isPlaying?: boolean;
  playbackSpeed?: number;
}

const FloorMap = ({ floor, imageUrl, trackingData, isPlaying, playbackSpeed = 1 }: FloorMapProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const animationRef = useRef<number>();
  const currentIndexRef = useRef(0);

  // Handle image load
  const handleImageLoad = () => {
    if (imageRef.current) {
      const { naturalWidth, naturalHeight } = imageRef.current;
      setImageDimensions({ width: naturalWidth, height: naturalHeight });
      console.log('Floor map image loaded:', { naturalWidth, naturalHeight, floor });
    }
  };

  // Clear canvas
  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  // Draw path on canvas
  const drawPath = (points: HistoryPoint[], upToIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas || imageDimensions.width === 0) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (points.length === 0) return;

    const displayedWidth = imageRef.current?.clientWidth || imageDimensions.width;
    const displayedHeight = imageRef.current?.clientHeight || imageDimensions.height;
    const scaleX = displayedWidth / imageDimensions.width;
    const scaleY = displayedHeight / imageDimensions.height;

    // Draw path line
    ctx.strokeStyle = 'rgba(6, 182, 212, 0.8)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = 'rgba(6, 182, 212, 0.5)';
    ctx.shadowBlur = 10;

    ctx.beginPath();
    for (let i = 0; i <= Math.min(upToIndex, points.length - 1); i++) {
      const point = points[i];
      const { px, py } = mapAndClamp(point.x, point.y, imageDimensions.width, imageDimensions.height);
      const scaledX = px * scaleX;
      const scaledY = py * scaleY;

      if (i === 0) {
        ctx.moveTo(scaledX, scaledY);
      } else {
        ctx.lineTo(scaledX, scaledY);
      }
    }
    ctx.stroke();

    // Draw current position marker
    if (upToIndex < points.length) {
      const current = points[upToIndex];
      const { px, py } = mapAndClamp(current.x, current.y, imageDimensions.width, imageDimensions.height);
      const scaledX = px * scaleX;
      const scaledY = py * scaleY;

      ctx.fillStyle = 'rgba(6, 182, 212, 1)';
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.arc(scaledX, scaledY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Inner dot
      ctx.fillStyle = 'white';
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(scaledX, scaledY, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // Animation loop
  useEffect(() => {
    if (!isPlaying || !trackingData || trackingData.length === 0) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      return;
    }

    let lastTime = Date.now();
    const frameDelay = 50 / playbackSpeed; // milliseconds per frame

    const animate = () => {
      const now = Date.now();
      const elapsed = now - lastTime;

      if (elapsed >= frameDelay) {
        lastTime = now;
        currentIndexRef.current++;

        if (currentIndexRef.current >= trackingData.length) {
          currentIndexRef.current = trackingData.length - 1;
          return; // Stop at end
        }

        drawPath(trackingData, currentIndexRef.current);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPlaying, trackingData, playbackSpeed, imageDimensions]);

  // Reset when tracking data changes
  useEffect(() => {
    currentIndexRef.current = 0;
    clearCanvas();
    if (trackingData && trackingData.length > 0) {
      drawPath(trackingData, 0);
    }
  }, [trackingData]);

  return (
    <Card className="relative bg-card border-border overflow-hidden">
      <div className="relative">
        <img
          ref={imageRef}
          src={imageUrl}
          alt={`Floor ${floor} plan`}
          className="w-full h-auto"
          onLoad={handleImageLoad}
        />
        <canvas
          ref={canvasRef}
          width={imageDimensions.width}
          height={imageDimensions.height}
          className="absolute top-0 left-0 w-full h-full pointer-events-none"
        />
      </div>
    </Card>
  );
};

export default FloorMap;
