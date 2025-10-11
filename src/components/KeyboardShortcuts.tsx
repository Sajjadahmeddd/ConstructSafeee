import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Keyboard, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const KeyboardShortcuts = () => {
  const [open, setOpen] = useState(false);

  const shortcuts = [
    {
      category: "Navigation",
      items: [
        { key: "Esc", description: "Return to 3D view from floor plan" },
        { key: "Enter / Space", description: "View floor plan (when in 3D)" },
        { key: "B", description: "Back to 3D view" },
      ]
    },
    {
      category: "Floor Selection",
      items: [
        { key: "1-9", description: "Jump to floor number" },
      ]
    },
    {
      category: "General",
      items: [
        { key: "?", description: "Show/hide this help panel" },
      ]
    }
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="fixed bottom-6 left-6 z-50 bg-background/80 backdrop-blur-sm border-border hover:bg-accent"
        >
          <Keyboard className="w-4 h-4 mr-2" />
          Shortcuts
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Keyboard className="w-5 h-5" />
            Keyboard Shortcuts
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {shortcuts.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h4 className="font-medium text-sm text-muted-foreground mb-2">
                {category.category}
              </h4>
              <div className="space-y-2">
                {category.items.map((shortcut, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm">{shortcut.description}</span>
                    <Badge variant="outline" className="font-mono text-xs">
                      {shortcut.key}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-xs text-muted-foreground pt-2 border-t">
          <p>Press the keys above to navigate quickly between views.</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default KeyboardShortcuts;