import { useState, useRef } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Flame, Upload, Video, Camera, AlertTriangle, Thermometer, Wind, MapPin } from "lucide-react";

const FireDetection = () => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [fireAlerts, setFireAlerts] = useState<Array<{
    id: number;
    timestamp: string;
    severity: "smoke" | "small-fire" | "large-fire";
    location: string;
    temperature: number;
    smokeLevel: number;
    status: "detected" | "confirmed" | "extinguished";
  }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleStartMonitoring = () => {
    setIsMonitoring(true);
    // Simulate fire detection alerts
    const mockAlerts = [
      {
        id: 1,
        timestamp: new Date().toLocaleTimeString(),
        severity: "large-fire" as const,
        location: "Zone F - Floor 4",
        temperature: 85,
        smokeLevel: 92,
        status: "detected" as const
      },
      {
        id: 2,
        timestamp: new Date(Date.now() - 180000).toLocaleTimeString(),
        severity: "small-fire" as const,
        location: "Zone E - Floor 2",
        temperature: 65,
        smokeLevel: 45,
        status: "confirmed" as const
      },
      {
        id: 3,
        timestamp: new Date(Date.now() - 480000).toLocaleTimeString(),
        severity: "smoke" as const,
        location: "Zone C - Floor 1",
        temperature: 42,
        smokeLevel: 28,
        status: "extinguished" as const
      }
    ];
    setFireAlerts(mockAlerts);
  };

  const handleStopMonitoring = () => {
    setIsMonitoring(false);
  };

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("File uploaded:", file.name);
      handleStartMonitoring();
    }
  };

  const activeAlerts = fireAlerts.filter(a => a.status === "detected" || a.status === "confirmed").length;
  const criticalAlerts = fireAlerts.filter(a => a.severity === "large-fire").length;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "large-fire": return "destructive";
      case "small-fire": return "default";
      case "smoke": return "secondary";
      default: return "default";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "large-fire": return <Flame className="h-5 w-5 text-red-600 animate-pulse" />;
      case "small-fire": return <Flame className="h-5 w-5 text-orange-600" />;
      case "smoke": return <Wind className="h-5 w-5 text-gray-600" />;
      default: return <Flame className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "detected": return "text-red-600 font-bold";
      case "confirmed": return "text-orange-600 font-semibold";
      case "extinguished": return "text-green-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Page Title */}
        <div className="flex items-center gap-3">
          <Flame className="h-10 w-10 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Fire Detection System</h1>
            <p className="text-muted-foreground">AI-powered fire and smoke detection</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{fireAlerts.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Active Alerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-orange-600">{activeAlerts}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{criticalAlerts}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">System Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <div className={`h-3 w-3 rounded-full ${isMonitoring ? "bg-green-600 animate-pulse" : "bg-gray-400"}`} />
                <span className="text-lg font-semibold">{isMonitoring ? "Online" : "Offline"}</span>
              </div>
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
                {isMonitoring ? (
                  <div className="text-center space-y-2">
                    <Video className="h-16 w-16 text-primary mx-auto animate-pulse" />
                    <p className="text-sm text-muted-foreground">Monitoring Active...</p>
                    <p className="text-xs text-muted-foreground">Scanning for fire and smoke</p>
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
                
                {!isMonitoring ? (
                  <Button onClick={handleStartMonitoring} className="flex-1">
                    <Camera className="h-4 w-4 mr-2" />
                    Start Monitoring
                  </Button>
                ) : (
                  <Button onClick={handleStopMonitoring} variant="destructive" className="flex-1">
                    Stop Monitoring
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Fire Alerts */}
          <Card>
            <CardHeader>
              <CardTitle>Fire Alerts</CardTitle>
              <CardDescription>Recent fire and smoke detections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {fireAlerts.length === 0 ? (
                  <Alert>
                    <AlertDescription>
                      No alerts. System is monitoring for fire and smoke.
                    </AlertDescription>
                  </Alert>
                ) : (
                  fireAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      {getSeverityIcon(alert.severity)}
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant={getSeverityColor(alert.severity)}>
                              {alert.severity.toUpperCase().replace("-", " ")}
                            </Badge>
                            <span className={`text-xs ${getStatusColor(alert.status)}`}>
                              {alert.status.toUpperCase()}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm font-medium">
                          <MapPin className="h-3 w-3" />
                          {alert.location}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Thermometer className="h-3 w-3" />
                            Temp: {alert.temperature}°C
                          </div>
                          <div className="flex items-center gap-1">
                            <Wind className="h-3 w-3" />
                            Smoke: {alert.smokeLevel}%
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Emergency Alert */}
        {criticalAlerts > 0 && (
          <Alert variant="destructive" className="border-2 border-red-600 animate-pulse">
            <AlertTriangle className="h-5 w-5" />
            <AlertDescription className="text-base font-semibold">
              🚨 CRITICAL ALERT: {criticalAlerts} large fire{criticalAlerts > 1 ? "s" : ""} detected! 
              Emergency services have been notified. Evacuate immediately!
            </AlertDescription>
          </Alert>
        )}

        {activeAlerts > 0 && criticalAlerts === 0 && (
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              {activeAlerts} active fire alert{activeAlerts > 1 ? "s" : ""} detected. 
              Fire suppression systems activated.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default FireDetection;
