import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Tag, TrackingFilter, HistoryPoint } from "@/types";
import { Play, Square, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface TrackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedTag?: Tag;
  tags: Tag[];
  onStartTracking: (filter: TrackingFilter) => void;
  onStopTracking: () => void;
  onClearTracking: () => void;
  isPlaying: boolean;
}

const TrackModal = ({
  open,
  onOpenChange,
  selectedTag,
  tags,
  onStartTracking,
  onStopTracking,
  onClearTracking,
  isPlaying,
}: TrackModalProps) => {
  const [filter, setFilter] = useState<TrackingFilter>({
    tag_mac: selectedTag?.tag_mac || "",
    floor: selectedTag?.floor || 1,
    from_date: new Date().toISOString().split('T')[0],
    to_date: new Date().toISOString().split('T')[0],
    from_time: "00:00",
    to_time: "23:59",
    place: "",
    playback_speed: 1,
  });

  useEffect(() => {
    if (selectedTag) {
      setFilter(prev => ({
        ...prev,
        tag_mac: selectedTag.tag_mac,
        floor: selectedTag.floor,
      }));
    }
  }, [selectedTag]);

  const handleStart = () => {
    if (!filter.tag_mac) {
      toast.error("Please select an employee");
      return;
    }
    onStartTracking(filter);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-foreground">Track Movement</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Configure tracking parameters and playback settings
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="employee" className="text-foreground">Employee</Label>
            <Select value={filter.tag_mac} onValueChange={(val) => setFilter({ ...filter, tag_mac: val })}>
              <SelectTrigger id="employee" className="bg-secondary border-border">
                <SelectValue placeholder="Select employee" />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border z-50">
                {tags.map((tag) => (
                  <SelectItem key={tag.tag_mac} value={tag.tag_mac}>
                    {tag.name} - {tag.area}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from_date" className="text-foreground">From Date</Label>
              <Input
                id="from_date"
                type="date"
                value={filter.from_date}
                onChange={(e) => setFilter({ ...filter, from_date: e.target.value })}
                className="bg-secondary border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to_date" className="text-foreground">To Date</Label>
              <Input
                id="to_date"
                type="date"
                value={filter.to_date}
                onChange={(e) => setFilter({ ...filter, to_date: e.target.value })}
                className="bg-secondary border-border text-foreground"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from_time" className="text-foreground">From Time</Label>
              <Input
                id="from_time"
                type="time"
                value={filter.from_time}
                onChange={(e) => setFilter({ ...filter, from_time: e.target.value })}
                className="bg-secondary border-border text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to_time" className="text-foreground">To Time</Label>
              <Input
                id="to_time"
                type="time"
                value={filter.to_time}
                onChange={(e) => setFilter({ ...filter, to_time: e.target.value })}
                className="bg-secondary border-border text-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="place" className="text-foreground">Place (Optional)</Label>
            <Input
              id="place"
              placeholder="Filter by area..."
              value={filter.place}
              onChange={(e) => setFilter({ ...filter, place: e.target.value })}
              className="bg-secondary border-border text-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-foreground">Playback Speed: {filter.playback_speed}x</Label>
            <Slider
              value={[filter.playback_speed]}
              onValueChange={(val) => setFilter({ ...filter, playback_speed: val[0] })}
              min={0.5}
              max={5}
              step={0.5}
              className="py-4"
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleStart}
            disabled={isPlaying}
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Play className="h-4 w-4 mr-2" />
            Start
          </Button>
          <Button
            onClick={onStopTracking}
            disabled={!isPlaying}
            variant="secondary"
            className="flex-1"
          >
            <Square className="h-4 w-4 mr-2" />
            Stop
          </Button>
          <Button
            onClick={onClearTracking}
            variant="outline"
            className="flex-1"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TrackModal;
