import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Plane, Radio, Battery, Camera, Play, Pause } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface DroneFeed {
  id: number;
  name: string;
  location: string;
  status: "active" | "idle" | "charging";
  battery: number;
  altitude: number;
  speed: number;
  signal: number;
}

export function LiveDroneFeeds() {
  const [selectedDrone, setSelectedDrone] = useState(1);
  
  const drones: DroneFeed[] = [
    { id: 1, name: "Drone Alpha", location: "Field A - North", status: "active", battery: 87, altitude: 45, speed: 12, signal: 95 },
    { id: 2, name: "Drone Beta", location: "Field B - East", status: "active", battery: 72, altitude: 38, speed: 15, signal: 88 },
    { id: 3, name: "Drone Gamma", location: "Charging Station", status: "charging", battery: 45, altitude: 0, speed: 0, signal: 100 },
    { id: 4, name: "Drone Delta", location: "Field C - Center", status: "idle", battery: 91, altitude: 0, speed: 0, signal: 92 }
  ];

  const currentDrone = drones.find(d => d.id === selectedDrone) || drones[0];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "idle": return "bg-yellow-500";
      case "charging": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  const getBatteryColor = (battery: number) => {
    if (battery >= 70) return "bg-green-500";
    if (battery >= 40) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="space-y-6">
      {/* Main Feed View */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Live Camera Feed - {currentDrone.name}
              </CardTitle>
              <CardDescription>
                Real-time multispectral and hyperspectral imaging
              </CardDescription>
            </div>
            <Badge className={getStatusColor(currentDrone.status)}>
              ● {currentDrone.status.toUpperCase()}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Video Feed */}
          <div className="relative w-full h-[400px] bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449"
              alt="Drone aerial view of agricultural field"
              className="w-full h-full object-cover opacity-90"
            />
            
            {/* Overlay HUD */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Crosshair */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-12 h-12 border-2 border-green-400 rounded-full opacity-70" />
                <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-green-400 opacity-50" />
                <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-green-400 opacity-50" />
              </div>

              {/* Top Info Bar */}
              <div className="absolute top-4 left-4 right-4 flex justify-between text-white text-sm font-mono">
                <div className="bg-black/70 px-3 py-1 rounded backdrop-blur">
                  <span className="text-green-400">●</span> RECORDING
                </div>
                <div className="bg-black/70 px-3 py-1 rounded backdrop-blur">
                  {new Date().toLocaleTimeString()}
                </div>
              </div>

              {/* Bottom Info */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 p-3 rounded backdrop-blur text-white text-xs font-mono">
                <div className="grid grid-cols-4 gap-4">
                  <div>
                    <div className="text-gray-400">ALTITUDE</div>
                    <div className="text-lg font-bold">{currentDrone.altitude}m</div>
                  </div>
                  <div>
                    <div className="text-gray-400">SPEED</div>
                    <div className="text-lg font-bold">{currentDrone.speed} km/h</div>
                  </div>
                  <div>
                    <div className="text-gray-400">LOCATION</div>
                    <div className="text-sm">{currentDrone.location}</div>
                  </div>
                  <div>
                    <div className="text-gray-400">SIGNAL</div>
                    <div className="text-lg font-bold">{currentDrone.signal}%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-2">
            <Button variant="outline" size="sm">
              <Pause className="h-4 w-4 mr-2" />
              Pause
            </Button>
            <Button variant="outline" size="sm">
              <Play className="h-4 w-4 mr-2" />
              Resume
            </Button>
            <Button variant="outline" size="sm">
              <Camera className="h-4 w-4 mr-2" />
              Capture
            </Button>
            <Button variant="outline" size="sm">
              Switch Mode
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Drone Fleet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {drones.map((drone) => (
          <Card
            key={drone.id}
            className={`cursor-pointer transition-all ${
              selectedDrone === drone.id ? "ring-2 ring-primary" : ""
            }`}
            onClick={() => setSelectedDrone(drone.id)}
          >
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Plane className="h-5 w-5" />
                  <span className="font-bold">{drone.name}</span>
                </div>
                <Badge className={getStatusColor(drone.status)} variant="outline">
                  {drone.status}
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Battery className="h-3 w-3" />
                    Battery:
                  </span>
                  <span className="font-bold">{drone.battery}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${getBatteryColor(drone.battery)} h-2 rounded-full transition-all`}
                    style={{ width: `${drone.battery}%` }}
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Radio className="h-3 w-3" />
                    Signal:
                  </span>
                  <span className="font-bold">{drone.signal}%</span>
                </div>

                <div className="text-xs text-muted-foreground pt-2 border-t">
                  📍 {drone.location}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional Feeds */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Multispectral View</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-32 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold">
              NDVI Analysis Active
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thermal Imaging</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-32 bg-gradient-to-br from-blue-600 via-red-500 to-yellow-400 rounded-lg flex items-center justify-center text-white font-bold">
              Heat Map Active
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Hyperspectral Scan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-32 bg-gradient-to-br from-green-600 via-cyan-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              Nutrient Detection
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
