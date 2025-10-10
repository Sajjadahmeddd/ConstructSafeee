import { Tag, HistoryPoint, LocationSample } from "@/types";

const names = [
  "John Smith", "Sarah Johnson", "Mike Davis", "Emma Wilson", "James Brown",
  "Olivia Taylor", "William Anderson", "Sophia Martinez", "Benjamin Garcia", "Isabella Rodriguez",
  "Lucas Hernandez", "Mia Lopez", "Alexander Gonzalez", "Charlotte Wilson", "Ethan Moore",
  "Amelia Jackson", "Daniel Martin", "Harper Lee", "Matthew White", "Evelyn Harris",
  "David Thompson", "Abigail Clark", "Joseph Lewis", "Emily Robinson", "Andrew Walker",
  "Elizabeth Hall", "Ryan Allen", "Sofia Young", "Christopher King", "Avery Wright",
  "Joshua Lopez", "Ella Hill", "Nicholas Scott", "Scarlett Green", "Jacob Adams",
  "Grace Baker", "Logan Nelson", "Chloe Carter", "Samuel Mitchell", "Zoey Roberts",
  "Nathan Turner", "Lily Phillips", "Caleb Campbell", "Hannah Parker", "Isaac Evans",
  "Nora Edwards", "Gabriel Collins", "Layla Stewart", "Owen Sanchez", "Penelope Morris"
];

const areas = [
  "Manager Office", "Working Area", "Construction Zone A", "Construction Zone B",
  "Equipment Storage", "Reception", "Store Room 1", "Store Room 2",
  "Dining Area", "Production Room", "Assembly Line", "Quality Control",
  "Maintenance Area", "Security Office", "Conference Room"
];

// Generate 50 tags distributed across floors
export const mockTags: Tag[] = Array.from({ length: 50 }, (_, i) => {
  let floor: number;
  if (i < 5) floor = 1; // Basement: 5 tags (0-4)
  else if (i < 20) floor = 2; // Ground Floor: 15 tags (5-19)
  else if (i < 24) floor = 3; // Floor 1: 4 tags (20-23)
  else if (i < 28) floor = 4; // Floor 2: 4 tags (24-27)
  else if (i < 32) floor = 5; // Floor 3: 4 tags (28-31)
  else if (i < 36) floor = 6; // Floor 4: 4 tags (32-35)
  else if (i < 40) floor = 7; // Floor 5: 4 tags (36-39)
  else if (i < 44) floor = 8; // Floor 6: 4 tags (40-43)
  else if (i < 48) floor = 9; // Floor 7: 4 tags (44-47)
  else floor = 10; // Floor 8: 2 tags (48-49)

  return {
    tag_mac: `C300003583${(0xEA + i).toString(16).toUpperCase()}`,
    name: names[i],
    area: areas[Math.floor(Math.random() * areas.length)],
    floor,
    status: "active",
    last_seen: new Date(Date.now() - Math.random() * 300000).toISOString(),
    x: -25 + Math.random() * 50,
    y: -12 + Math.random() * 24,
  };
});

// Generate mock location samples for history view
export const generateMockLocationSamples = (
  tag_mac: string,
  floor: number,
  limit: number = 210
): LocationSample[] => {
  const samples: LocationSample[] = [];
  const now = new Date();
  
  for (let i = 0; i < limit; i++) {
    const timestamp = new Date(now.getTime() - i * 1000); // 1 second intervals backwards
    const areaIndex = Math.floor(Math.random() * 3);
    const area = areaIndex === 0 ? "Working Area" : areaIndex === 1 ? "Manager Office" : "Production Room";
    
    samples.push({
      timestamp: timestamp.toISOString(),
      area,
      x: -25 + Math.random() * 50,
      y: -12 + Math.random() * 24,
    });
  }
  
  return samples;
};

// Generate area visit summary
export const generateAreaVisitSummary = (tag_mac: string) => {
  const areas = [
    { name: "Reception", visits: 0, duration: 0, lastVisit: null },
    { name: "Store Room 1", visits: 0, duration: 0, lastVisit: null },
    { name: "Store Room 2", visits: 0, duration: 0, lastVisit: null },
    { name: "Manager Office", visits: 21, duration: 6915.5, lastVisit: "4:34:34 PM" },
    { name: "Working Area 1", visits: 0, duration: 0, lastVisit: null },
    { name: "Working Area 2", visits: 0, duration: 0, lastVisit: null },
    { name: "Dining Area", visits: 0, duration: 0, lastVisit: null },
    { name: "Production Room", visits: 2, duration: 658.8, lastVisit: "4:34:34 PM" },
  ];
  
  return areas;
};
