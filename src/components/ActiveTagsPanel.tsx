import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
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
  const [selectedTagMac, setSelectedTagMac] = useState<string>(tags[0]?.tag_mac || "");
  const selectedTag = tags.find(tag => tag.tag_mac === selectedTagMac);

  return (
    <Card className="h-full bg-card border-border">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <MapPin className="h-5 w-5 text-primary" />
          Active Tags
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={selectedTagMac} onValueChange={setSelectedTagMac}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a tag" />
          </SelectTrigger>
          <SelectContent className="bg-popover z-50">
            {tags.map((tag) => (
              <SelectItem key={tag.tag_mac} value={tag.tag_mac}>
                {tag.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {selectedTag && (
          <div 
            className="bg-secondary rounded-lg p-4 space-y-3 transition-all hover:bg-secondary/80 cursor-pointer"
            onClick={() => onTrackTag(selectedTag)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-semibold text-lg text-foreground">{selectedTag.name}</p>
                <p className="text-xs text-muted-foreground font-mono mt-1">{selectedTag.tag_mac}</p>
              </div>
              <Badge variant={selectedTag.status === 'active' ? 'default' : 'secondary'} className="ml-2">
                {selectedTag.status || 'active'}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span>{selectedTag.area} - {formatFloor(selectedTag.floor)}</span>
            </div>
            {selectedTag.last_seen && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>{new Date(selectedTag.last_seen).toLocaleTimeString()}</span>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ActiveTagsPanel;
