import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tag } from "@/types";
import { MapPin, Clock } from "lucide-react";

interface ActiveTagsPanelProps {
  tags: Tag[];
  onTrackTag: (tag: Tag) => void;
}

// Map numeric floor id to human-readable label consistent with selector
const formatFloor = (floor: number) => {
  if (floor === 1) return "Basement";
  if (floor === 2) return "Ground Floor";
  return `Floor ${floor - 2}`;
};

const ActiveTagsPanel = ({ tags, onTrackTag }: ActiveTagsPanelProps) => {
  return (
    <Card className="h-full bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Active Tags
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {tags.map((tag) => (
          <div 
            key={tag.tag_mac} 
            className="bg-secondary rounded-lg p-3 space-y-2 transition-all hover:bg-secondary/80 cursor-pointer"
            onClick={() => onTrackTag(tag)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-semibold text-foreground">{tag.name}</p>
                <p className="text-xs text-muted-foreground font-mono">{tag.tag_mac}</p>
              </div>
              <Badge variant={tag.status === 'active' ? 'default' : 'secondary'} className="ml-2">
                {tag.status || 'active'}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span>{tag.area} - {formatFloor(tag.floor)}</span>
            </div>
            {tag.last_seen && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3 w-3" />
                <span>{new Date(tag.last_seen).toLocaleTimeString()}</span>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default ActiveTagsPanel;
