export interface Tag {
  tag_mac: string;
  name: string;
  area: string;
  floor: number;
  status?: 'active' | 'inactive';
  last_seen?: string;
  x?: number;
  y?: number;
}

export interface HistoryPoint {
  ts: string;
  x: number;
  y: number;
  area: string;
  floor: number;
}

export interface Floor {
  id: number;
  name: string;
  image_url: string;
  width: number;
  height: number;
}

export interface TrackingFilter {
  tag_mac: string;
  floor: number;
  from_date: string;
  to_date: string;
  from_time: string;
  to_time: string;
  place?: string;
  playback_speed: number;
}
