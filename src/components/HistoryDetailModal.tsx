import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Tag, LocationSample, AreaVisit, HistoryFilter } from "@/types";
import { generateMockLocationSamples, generateAreaVisitSummary } from "@/hooks/useMockData";
import { Search, X, Check, MapPin, Clock } from "lucide-react";

interface HistoryDetailModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tag: Tag;
}

const HistoryDetailModal = ({ open, onOpenChange, tag }: HistoryDetailModalProps) => {
  const [filter, setFilter] = useState<HistoryFilter>({
    from_date: "",
    to_date: "",
    from_time: "",
    to_time: "",
    place: "all",
    sort_by: "timestamp",
    order: "newest"
  });

  const [samples] = useState<LocationSample[]>(generateMockLocationSamples(tag.tag_mac, tag.floor));
  const [areaVisits] = useState<AreaVisit[]>(generateAreaVisitSummary(tag.tag_mac));

  const handleApplyFilters = () => {
    console.log("Applying filters:", filter);
  };

  const handleClearAll = () => {
    setFilter({
      from_date: "",
      to_date: "",
      from_time: "",
      to_time: "",
      place: "all",
      sort_by: "timestamp",
      order: "newest"
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto bg-card border-border">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl">{tag.name} – History</DialogTitle>
            <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Filter & Sort Options */}
          <Card className="bg-secondary/50 border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-4">
                <Search className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-semibold">Filter & Sort Options</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="text-primary">📅</span> From Date:
                  </label>
                  <Input
                    type="date"
                    value={filter.from_date}
                    onChange={(e) => setFilter({ ...filter, from_date: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="text-primary">📅</span> To Date:
                  </label>
                  <Input
                    type="date"
                    value={filter.to_date}
                    onChange={(e) => setFilter({ ...filter, to_date: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" /> From Time:
                  </label>
                  <Input
                    type="time"
                    value={filter.from_time}
                    onChange={(e) => setFilter({ ...filter, from_time: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" /> To Time:
                  </label>
                  <Input
                    type="time"
                    value={filter.to_time}
                    onChange={(e) => setFilter({ ...filter, to_time: e.target.value })}
                    className="bg-background border-border"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" /> Place:
                  </label>
                  <Select value={filter.place} onValueChange={(v) => setFilter({ ...filter, place: v })}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="all">All Places</SelectItem>
                      <SelectItem value="manager">Manager Office</SelectItem>
                      <SelectItem value="working">Working Area</SelectItem>
                      <SelectItem value="production">Production Room</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="text-primary">🔀</span> Sort By:
                  </label>
                  <Select value={filter.sort_by} onValueChange={(v) => setFilter({ ...filter, sort_by: v })}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="timestamp">Timestamp</SelectItem>
                      <SelectItem value="area">Area</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-2">
                    <span className="text-primary">📊</span> Order:
                  </label>
                  <Select value={filter.order} onValueChange={(v) => setFilter({ ...filter, order: v })}>
                    <SelectTrigger className="bg-background border-border">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-popover border-border">
                      <SelectItem value="newest">Newest First</SelectItem>
                      <SelectItem value="oldest">Oldest First</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-3 mt-6 justify-end">
                <Button onClick={handleClearAll} variant="outline" className="gap-2">
                  <X className="h-4 w-4" /> Clear All
                </Button>
                <Button onClick={handleApplyFilters} className="gap-2 bg-primary text-primary-foreground">
                  <Check className="h-4 w-4" /> Apply Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Area Visit Summary */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-semibold">Area Visit Summary</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {areaVisits.map((area) => (
                <Card key={area.name} className="bg-secondary border-border">
                  <CardContent className="pt-4">
                    <h4 className="font-semibold text-foreground mb-2">{area.name}</h4>
                    {area.visits > 0 ? (
                      <div className="text-sm space-y-1 text-muted-foreground">
                        <p>Visits: {area.visits}</p>
                        <p>Total: ~{area.duration.toFixed(1)}m</p>
                        <p>Last: {area.lastVisit}</p>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No visits</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Recent Location Samples */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">📍</span>
                <h3 className="text-lg font-semibold">Recent Location Samples</h3>
                <span className="text-sm text-muted-foreground">({samples.length} results)</span>
              </div>
            </div>

            <div className="border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary/20">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          Date/Time
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          Area
                        </div>
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        <span className="text-primary">🔷</span> X
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-semibold">
                        <span className="text-primary">🔶</span> Y
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {samples.slice(0, 20).map((sample, idx) => (
                      <tr key={idx} className="hover:bg-secondary/50 transition-colors">
                        <td className="px-4 py-3 text-sm">
                          {new Date(sample.timestamp).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-sm">{sample.area}</td>
                        <td className="px-4 py-3 text-sm font-mono">{sample.x.toFixed(13)}</td>
                        <td className="px-4 py-3 text-sm font-mono">{sample.y.toFixed(13)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default HistoryDetailModal;
