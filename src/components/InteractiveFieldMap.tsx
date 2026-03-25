import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { MapPin, Droplets, Leaf, AlertCircle, Plane } from "lucide-react";

interface FieldZone {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  soilHealth: number;
  crop: string;
  status: string;
  moisture: number;
  threats: number;
}

export function InteractiveFieldMap() {
  const [selectedZone, setSelectedZone] = useState<FieldZone | null>(null);
  const [dronePositions, setDronePositions] = useState([
    { id: 1, x: 15, y: 20, status: "scanning" },
    { id: 2, x: 65, y: 45, status: "charging" },
    { id: 3, x: 40, y: 70, status: "idle" }
  ]);

  const zones: FieldZone[] = [
    { id: "A1", name: "Field A - North", x: 10, y: 10, width: 25, height: 30, soilHealth: 92, crop: "Wheat", status: "excellent", moisture: 78, threats: 0 },
    { id: "A2", name: "Field A - South", x: 10, y: 45, width: 25, height: 30, soilHealth: 68, crop: "Corn", status: "warning", moisture: 62, threats: 1 },
    { id: "B1", name: "Field B - East", x: 40, y: 10, width: 25, height: 30, soilHealth: 87, crop: "Soybean", status: "good", moisture: 71, threats: 0 },
    { id: "B2", name: "Field B - West", x: 40, y: 45, width: 25, height: 30, soilHealth: 55, crop: "Fallow", status: "poor", moisture: 45, threats: 2 },
    { id: "C1", name: "Field C - Center", x: 70, y: 10, width: 25, height: 30, soilHealth: 94, crop: "Rice", status: "excellent", moisture: 85, threats: 0 },
    { id: "C2", name: "Field C - Border", x: 70, y: 45, width: 25, height: 30, soilHealth: 81, crop: "Wheat", status: "good", moisture: 68, threats: 1 }
  ];

  const getHealthColor = (health: number) => {
    if (health >= 85) return "rgb(34, 197, 94)"; // green
    if (health >= 70) return "rgb(234, 179, 8)"; // yellow
    if (health >= 50) return "rgb(249, 115, 22)"; // orange
    return "rgb(239, 68, 68)"; // red
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent": return <Badge className="bg-green-500">Excellent</Badge>;
      case "good": return <Badge className="bg-blue-500">Good</Badge>;
      case "warning": return <Badge className="bg-yellow-500">Warning</Badge>;
      case "poor": return <Badge variant="destructive">Poor</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Map Visualization */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Interactive Field Map - 320 Acres
          </CardTitle>
          <CardDescription>
            Click on any zone to view detailed information. Live drone positions shown with plane icons.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative w-full h-[600px] bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-2 border-green-200 overflow-hidden">
            {/* Grid Lines */}
            <div className="absolute inset-0 opacity-20">
              {[...Array(10)].map((_, i) => (
                <div key={`h-${i}`} className="absolute w-full border-t border-green-400" style={{ top: `${i * 10}%` }} />
              ))}
              {[...Array(10)].map((_, i) => (
                <div key={`v-${i}`} className="absolute h-full border-l border-green-400" style={{ left: `${i * 10}%` }} />
              ))}
            </div>

            {/* Field Zones */}
            {zones.map((zone) => (
              <div
                key={zone.id}
                className="absolute cursor-pointer transition-all hover:scale-105 hover:shadow-lg"
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                  width: `${zone.width}%`,
                  height: `${zone.height}%`,
                  backgroundColor: getHealthColor(zone.soilHealth),
                  opacity: selectedZone?.id === zone.id ? 1 : 0.7,
                  border: selectedZone?.id === zone.id ? "3px solid #000" : "2px solid #fff",
                  borderRadius: "8px"
                }}
                onClick={() => setSelectedZone(zone)}
              >
                <div className="p-2 text-white">
                  <div className="font-bold text-sm">{zone.id}</div>
                  <div className="text-xs">{zone.crop}</div>
                  <div className="text-xs mt-1 bg-black/30 rounded px-1 inline-block">
                    {zone.soilHealth}%
                  </div>
                  {zone.threats > 0 && (
                    <AlertCircle className="h-4 w-4 mt-1 text-red-500 bg-white rounded-full" />
                  )}
                </div>
              </div>
            ))}

            {/* Drone Positions */}
            {dronePositions.map((drone) => (
              <div
                key={drone.id}
                className="absolute transition-all duration-1000"
                style={{
                  left: `${drone.x}%`,
                  top: `${drone.y}%`,
                  transform: "translate(-50%, -50%)"
                }}
              >
                <div className="relative">
                  <Plane className="h-6 w-6 text-blue-600 animate-pulse" />
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                    <Badge variant="secondary" className="text-xs">
                      D{drone.id}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-4 right-4 bg-white/95 p-3 rounded-lg shadow-lg">
              <div className="text-xs font-bold mb-2">Soil Health Legend</div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: "rgb(34, 197, 94)" }} />
                  <span>85-100%: Excellent</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: "rgb(234, 179, 8)" }} />
                  <span>70-84%: Good</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: "rgb(249, 115, 22)" }} />
                  <span>50-69%: Warning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: "rgb(239, 68, 68)" }} />
                  <span>&lt;50%: Poor</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Zone Details Panel */}
      <Card>
        <CardHeader>
          <CardTitle>Zone Details</CardTitle>
          <CardDescription>
            {selectedZone ? "Detailed information for selected zone" : "Select a zone on the map"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {selectedZone ? (
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-lg">{selectedZone.name}</h3>
                <p className="text-sm text-muted-foreground">Zone ID: {selectedZone.id}</p>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Status:</span>
                  {getStatusBadge(selectedZone.status)}
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Current Crop:</span>
                  <Badge variant="outline">{selectedZone.crop}</Badge>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Soil Health:</span>
                    <span className="font-bold">{selectedZone.soilHealth}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${selectedZone.soilHealth}%`,
                        backgroundColor: getHealthColor(selectedZone.soilHealth)
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-1">
                      <Droplets className="h-3 w-3" />
                      Moisture:
                    </span>
                    <span className="font-bold">{selectedZone.moisture}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${selectedZone.moisture}%` }}
                    />
                  </div>
                </div>

                {selectedZone.threats > 0 && (
                  <div className="flex justify-between items-center p-2 bg-red-50 rounded border border-red-200">
                    <span className="text-sm flex items-center gap-1 text-red-700">
                      <AlertCircle className="h-4 w-4" />
                      Active Threats:
                    </span>
                    <Badge variant="destructive">{selectedZone.threats}</Badge>
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-4 border-t">
                <Button className="w-full" size="sm">
                  <Plane className="h-4 w-4 mr-2" />
                  Deploy Drone Scan
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  <Leaf className="h-4 w-4 mr-2" />
                  View Nutrient Details
                </Button>
                <Button variant="outline" className="w-full" size="sm">
                  View Treatment History
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground">
              <MapPin className="h-12 w-12 mb-4 opacity-50" />
              <p>Click on any zone in the map to view detailed information and available actions.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
