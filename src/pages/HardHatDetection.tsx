import { useState, useRef } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { HardHat, Upload, Video, Camera, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

const HardHatDetection = () => {
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionResults, setDetectionResults] = useState<Array<{
    id: number;
    timestamp: string;
    status: "compliant" | "violation";
    confidence: number;
    location: string;
  }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleStartDetection = () => {
    setIsDetecting(true);
    // Simulate detection results
    const mockResults = [
      {
        id: 1,
        timestamp: new Date().toLocaleTimeString(),
        status: "compliant" as const,
        confidence: 98.5,
        location: "Zone A - Floor 2"
      },
      {
        id: 2,
        timestamp: new Date().toLocaleTimeString(),
        status: "violation" as const,
        confidence: 95.2,
        location: "Zone B - Floor 1"
      },
      {
        id: 3,
        timestamp: new Date().toLocaleTimeString(),
        status: "compliant" as const,
        confidence: 97.8,
        location: "Zone C - Floor 3"
      }
    ];
    setDetectionResults(mockResults);
  };

  const handleStopDetection = () => {
    setIsDetecting(false);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("File uploaded:", file.name);
      // Process the uploaded file here
      handleStartDetection();
    }
  };

  const violationCount = detectionResults.filter(r => r.status === "violation").length;
  const complianceRate = detectionResults.length > 0 
    ? ((detectionResults.length - violationCount) / detectionResults.length * 100).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Page Title */}
        <div className="flex items-center gap-3">
          <HardHat className="h-10 w-10 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Hard Hat Detection System</h1>
            <p className="text-muted-foreground">AI-powered PPE compliance monitoring</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Detections</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{detectionResults.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Violations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{violationCount}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Compliance Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-600">{complianceRate}%</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Video Feed / Upload Area */}
          <Card>
            <CardHeader>
              <CardTitle>Detection Feed</CardTitle>
              <CardDescription>Upload video or connect live camera</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border-2 border-dashed">
                {isDetecting ? (
                  <div className="text-center space-y-2">
                    <Video className="h-16 w-16 text-primary mx-auto animate-pulse" />
                    <p className="text-sm text-muted-foreground">Detection Active...</p>
                  </div>
                ) : (
                  <div className="text-center space-y-2">
                    <Camera className="h-16 w-16 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">No video source</p>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*,image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Button onClick={handleFileUpload} variant="outline" className="flex-1">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Video/Image
                </Button>
                
                {!isDetecting ? (
                  <Button onClick={handleStartDetection} className="flex-1">
                    <Camera className="h-4 w-4 mr-2" />
                    Start Detection
                  </Button>
                ) : (
                  <Button onClick={handleStopDetection} variant="destructive" className="flex-1">
                    <XCircle className="h-4 w-4 mr-2" />
                    Stop Detection
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Detection Results */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Detections</CardTitle>
              <CardDescription>Real-time compliance monitoring results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {detectionResults.length === 0 ? (
                  <Alert>
                    <AlertDescription>
                      No detections yet. Start detection to see results.
                    </AlertDescription>
                  </Alert>
                ) : (
                  detectionResults.map((result) => (
                    <div
                      key={result.id}
                      className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      {result.status === "compliant" ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
                      )}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <Badge variant={result.status === "compliant" ? "default" : "destructive"}>
                            {result.status === "compliant" ? "Compliant" : "Violation"}
                          </Badge>
                          <span className="text-xs text-muted-foreground">{result.timestamp}</span>
                        </div>
                        <p className="text-sm font-medium">{result.location}</p>
                        <p className="text-xs text-muted-foreground">
                          Confidence: {result.confidence}%
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alert for Violations */}
        {violationCount > 0 && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {violationCount} safety violation{violationCount > 1 ? "s" : ""} detected! 
              Immediate action required to ensure worker safety.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default HardHatDetection;
