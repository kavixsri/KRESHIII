import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Plane, Camera, Zap, MapPin } from "lucide-react";

export function FieldScanning() {
  const scanningSessions = [
    {
      id: 1,
      fieldName: "Field A - North Section",
      date: "2025-01-15",
      status: "completed",
      droneType: "Multispectral DJI P4",
      coverage: 100,
      resolution: "5cm/pixel",
      spectralBands: 5,
    },
    {
      id: 2,
      fieldName: "Field B - Central Area",
      date: "2025-01-14",
      status: "processing",
      droneType: "Hyperspectral MicaSense",
      coverage: 75,
      resolution: "3cm/pixel",
      spectralBands: 240,
    },
    {
      id: 3,
      fieldName: "Field C - South Section",
      date: "2025-01-16",
      status: "scheduled",
      droneType: "Multispectral DJI P4",
      coverage: 0,
      resolution: "5cm/pixel",
      spectralBands: 5,
    },
  ];

  const droneFleet = [
    {
      id: "DRONE-001",
      type: "Multispectral DJI P4",
      status: "active",
      battery: 85,
      location: "Field A",
      flightTime: "2.5 hours",
    },
    {
      id: "DRONE-002",
      type: "Hyperspectral MicaSense",
      status: "charging",
      battery: 45,
      location: "Charging Station",
      flightTime: "1.8 hours",
    },
    {
      id: "DRONE-003",
      type: "Solar Seeding Drone",
      status: "maintenance",
      battery: 100,
      location: "Workshop",
      flightTime: "4.2 hours",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500";
      case "processing": return "bg-blue-500";
      case "scheduled": return "bg-yellow-500";
      case "active": return "bg-green-500";
      case "charging": return "bg-orange-500";
      case "maintenance": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Scanning View */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Live Field Scanning
            </CardTitle>
            <CardDescription>
              Real-time multispectral and hyperspectral imaging
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1677126577258-1a82fdf1a976?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBkcm9uZSUyMGZpZWxkJTIwbW9uaXRvcmluZ3xlbnwxfHx8fDE3NTg3MTY2OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Drone field monitoring"
                className="w-full h-48 object-cover rounded-lg"
              />
              <div className="absolute top-2 right-2">
                <Badge variant="destructive" className="animate-pulse">
                  ● LIVE
                </Badge>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span>Current Scan Progress</span>
                <span>75%</span>
              </div>
              <Progress value={75} className="w-full" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Spectral Bands: 240</span>
                <span>Resolution: 3cm/pixel</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Drone Fleet Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5" />
              Drone Fleet Status
            </CardTitle>
            <CardDescription>
              Solar-powered autonomous drone fleet
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {droneFleet.map((drone) => (
                <div key={drone.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${getStatusColor(drone.status)}`} />
                    <div>
                      <p className="font-medium">{drone.id}</p>
                      <p className="text-sm text-muted-foreground">{drone.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm">
                      <Zap className="h-3 w-3" />
                      {drone.battery}%
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {drone.location}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Scanning Sessions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Scanning Sessions</CardTitle>
          <CardDescription>
            Historical field scanning data and analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scanningSessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Badge variant={session.status === 'completed' ? 'default' : session.status === 'processing' ? 'secondary' : 'outline'}>
                    {session.status}
                  </Badge>
                  <div>
                    <h4 className="font-medium">{session.fieldName}</h4>
                    <p className="text-sm text-muted-foreground">{session.date} • {session.droneType}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm">{session.spectralBands} bands</p>
                    <p className="text-xs text-muted-foreground">{session.resolution}</p>
                  </div>
                  <div className="w-20">
                    <Progress value={session.coverage} />
                    <p className="text-xs text-center mt-1">{session.coverage}%</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View Results
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}