import { Tag, HistoryPoint } from "@/types";

// Mock active tags
export const mockTags: Tag[] = [
  {
    tag_mac: "C300003583EA",
    name: "John Smith",
    area: "Manager Office",
    floor: 2,
    status: "active",
    last_seen: new Date().toISOString(),
    x: 0.5,
    y: 0.5,
  },
  {
    tag_mac: "C300003583EB",
    name: "Sarah Johnson",
    area: "Construction Zone A",
    floor: 5,
    status: "active",
    last_seen: new Date().toISOString(),
    x: 0.3,
    y: 0.7,
  },
  {
    tag_mac: "C300003583EC",
    name: "Mike Davis",
    area: "Equipment Storage",
    floor: 1,
    status: "active",
    last_seen: new Date().toISOString(),
    x: 0.8,
    y: 0.4,
  },
];

// Generate mock history data for tracking
export const generateMockHistory = (
  tag_mac: string,
  floor: number,
  fromDate: string,
  toDate: string
): HistoryPoint[] => {
  const points: HistoryPoint[] = [];
  const startDate = new Date(fromDate);
  const numPoints = 50;
  
  // Create a path that moves around the floor
  for (let i = 0; i < numPoints; i++) {
    const t = i / numPoints;
    const timestamp = new Date(startDate.getTime() + i * 60000); // 1 minute intervals
    
    // Create a figure-8 pattern
    const x = 0.5 + 0.3 * Math.sin(t * Math.PI * 4);
    const y = 0.5 + 0.3 * Math.sin(t * Math.PI * 2);
    
    points.push({
      ts: timestamp.toISOString(),
      x: Math.max(0.1, Math.min(0.9, x)),
      y: Math.max(0.1, Math.min(0.9, y)),
      area: i % 3 === 0 ? "Zone A" : i % 3 === 1 ? "Zone B" : "Zone C",
      floor,
    });
  }
  
  return points;
};
