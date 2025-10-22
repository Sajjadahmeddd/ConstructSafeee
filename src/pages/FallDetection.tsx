import { useState, useRef } from "react";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { UserX, Upload, Video, Camera, AlertCircle, Activity, Clock } from "lucide-react";

const FallDetection = () => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [fallIncidents, setFallIncidents] = useState<Array<{
    id: number;
    timestamp: string;
    severity: "low" | "medium" | "high";
    location: string;
    workerName: string;
    responseTime: string;
    status: "pending" | "responded" | "resolved";
  }>>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleStartMonitoring = () => {
    setIsMonitoring(true);
    // Simulate fall detection incidents
    const mockIncidents = [
      {
        id: 1,
        timestamp: new Date().toLocaleTimeString(),
        severity: "high" as const,
        location: "Zone D - Floor 3",
        workerName: "Worker #245",
        responseTime: "< 30s",
        status: "pending" as const
      },
      {
        id: 2,
        timestamp: new Date(Date.now() - 300000).toLocaleTimeString(),
        severity: "medium" as const,
        location: "Zone A - Floor 1",
        workerName: "Worker #178",
        responseTime: "2m 15s",
        status: "responded" as const
      },
      {
        id: 3,
        timestamp: new Date(Date.now() - 600000).toLocaleTimeString(),
        severity: "low" as const,
        location: "Zone B - Floor 2",
        workerName: "Worker #332",
        responseTime: "1m 45s",
        status: "resolved" as const
      }
    ];
    setFallIncidents(mockIncidents);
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

  const pendingIncidents = fallIncidents.filter(i => i.status === "pending").length;
  const avgResponseTime = fallIncidents.length > 0 ? "1m 30s" : "N/A";

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "text-red-600";
      case "responded": return "text-yellow-600";
      case "resolved": return "text-green-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto p-6 space-y-6">
        {/* Page Title */}
        <div className="flex items-center gap-3">
          <UserX className="h-10 w-10 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Fall Detection System</h1>
            <p className="text-muted-foreground">Real-time worker safety monitoring</p>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Incidents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{fallIncidents.length}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Response</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-destructive">{pendingIncidents}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Avg Response Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-blue-600">{avgResponseTime}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Monitoring Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Activity className={`h-5 w-5 ${isMonitoring ? "text-green-600 animate-pulse" : "text-gray-400"}`} />
                <span className="text-lg font-semibold">{isMonitoring ? "Active" : "Inactive"}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Video Feed / Upload Area */}
          <Card>
            <CardHeader>
              <CardTitle>Monitoring Feed</CardTitle>
              <CardDescription>Upload video or connect live camera</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center border-2 border-dashed">
                {isMonitoring ? (
                  <div className="text-center space-y-2">
                    <Video className="h-16 w-16 text-primary mx-auto animate-pulse" />
                    <p className="text-sm text-muted-foreground">Monitoring Active...</p>
                    <p className="text-xs text-muted-foreground">AI analyzing movement patterns</p>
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

          {/* Fall Incidents */}
          <Card>
            <CardHeader>
              <CardTitle>Fall Incidents</CardTitle>
              <CardDescription>Recent fall detection alerts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {fallIncidents.length === 0 ? (
                  <Alert>
                    <AlertDescription>
                      No incidents detected. Start monitoring to track falls.
                    </AlertDescription>
                  </Alert>
                ) : (
                  fallIncidents.map((incident) => (
                    <div
                      key={incident.id}
                      className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <AlertCircle className={`h-5 w-5 mt-0.5 ${
                        incident.severity === "high" ? "text-red-600" :
                        incident.severity === "medium" ? "text-yellow-600" : "text-blue-600"
                      }`} />
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Badge variant={getSeverityColor(incident.severity)}>
                              {incident.severity.toUpperCase()}
                            </Badge>
                            <span className={`text-xs font-medium ${getStatusColor(incident.status)}`}>
                              {incident.status.toUpperCase()}
                            </span>
                          </div>
                          <span className="text-xs text-muted-foreground">{incident.timestamp}</span>
                        </div>
                        <p className="text-sm font-medium">{incident.workerName}</p>
                        <p className="text-xs text-muted-foreground">{incident.location}</p>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          Response: {incident.responseTime}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Critical Alert */}
        {pendingIncidents > 0 && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {pendingIncidents} fall incident{pendingIncidents > 1 ? "s" : ""} require immediate attention! 
              Emergency response team has been notified.
            </AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
};

export default FallDetection;
