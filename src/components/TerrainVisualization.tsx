import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Mountain, Droplets, TrendingDown, TrendingUp, Layers } from "lucide-react";

export function TerrainVisualization() {
  const [viewMode, setViewMode] = useState<"elevation" | "drainage" | "irrigation">("elevation");

  // Generate 3D-like terrain grid
  const generateTerrainGrid = () => {
    const grid = [];
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < 30; x++) {
        const elevation = Math.sin(x / 5) * Math.cos(y / 5) * 20 + 50 + Math.random() * 10;
        grid.push({ x, y, elevation });
      }
    }
    return grid;
  };

  const terrainData = generateTerrainGrid();

  const getElevationColor = (elevation: number) => {
    if (elevation >= 70) return "#10b981"; // High - Green
    if (elevation >= 55) return "#84cc16"; // Medium-High - Lime
    if (elevation >= 45) return "#facc15"; // Medium - Yellow
    if (elevation >= 35) return "#f59e0b"; // Medium-Low - Orange
    return "#ef4444"; // Low - Red
  };

  const getDrainageColor = (elevation: number) => {
    // Lower elevations = better drainage in this visualization
    if (elevation < 40) return "#3b82f6"; // Excellent drainage
    if (elevation < 50) return "#60a5fa"; // Good drainage
    if (elevation < 60) return "#93c5fd"; // Fair drainage
    return "#dbeafe"; // Poor drainage
  };

  const elevationZones = [
    { name: "Field A - North", minElev: 58, maxElev: 72, avgElev: 65, drainage: "Good", slope: "Gentle" },
    { name: "Field A - South", minElev: 42, maxElev: 56, avgElev: 49, drainage: "Excellent", slope: "Moderate" },
    { name: "Field B - East", minElev: 52, maxElev: 68, avgElev: 60, drainage: "Good", slope: "Gentle" },
    { name: "Field B - West", minElev: 38, maxElev: 52, avgElev: 45, drainage: "Excellent", slope: "Steep" },
    { name: "Field C - Center", minElev: 48, maxElev: 64, avgElev: 56, drainage: "Fair", slope: "Flat" },
    { name: "Field C - Border", minElev: 44, maxElev: 58, avgElev: 51, drainage: "Good", slope: "Gentle" }
  ];

  const irrigationPoints = [
    { x: 25, y: 50, coverage: 35, name: "Pump Station #1" },
    { x: 50, y: 30, coverage: 40, name: "Pump Station #2" },
    { x: 75, y: 60, coverage: 38, name: "Pump Station #3" }
  ];

  return (
    <div className="space-y-6">
      {/* View Mode Selector */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mountain className="h-5 w-5" />
            3D Terrain & Topography Analysis
          </CardTitle>
          <CardDescription>
            Visualize elevation, drainage patterns, and irrigation coverage
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-6">
            <Button
              variant={viewMode === "elevation" ? "default" : "outline"}
              onClick={() => setViewMode("elevation")}
            >
              <Layers className="h-4 w-4 mr-2" />
              Elevation Map
            </Button>
            <Button
              variant={viewMode === "drainage" ? "default" : "outline"}
              onClick={() => setViewMode("drainage")}
            >
              <Droplets className="h-4 w-4 mr-2" />
              Drainage Flow
            </Button>
            <Button
              variant={viewMode === "irrigation" ? "default" : "outline"}
              onClick={() => setViewMode("irrigation")}
            >
              <Droplets className="h-4 w-4 mr-2" />
              Irrigation Coverage
            </Button>
          </div>

          {/* 3D-like Terrain Visualization */}
          <div className="relative w-full h-[500px] bg-gradient-to-b from-sky-100 to-green-50 rounded-lg border-2 border-gray-200 overflow-hidden">
            {/* Grid Visualization */}
            <svg className="w-full h-full" viewBox="0 0 300 200" preserveAspectRatio="none">
              {terrainData.map((point, index) => {
                const color = viewMode === "elevation" 
                  ? getElevationColor(point.elevation)
                  : viewMode === "drainage"
                  ? getDrainageColor(point.elevation)
                  : "#86efac";
                
                const size = 10;
                const perspective = 1 - (point.y / 40);
                const adjustedX = point.x * size * perspective + 150 - (point.x * size * perspective / 2);
                const adjustedY = point.y * 8 + (70 - point.elevation) * 0.5;
                
                return (
                  <rect
                    key={index}
                    x={adjustedX}
                    y={adjustedY}
                    width={size * perspective}
                    height={size * perspective}
                    fill={color}
                    opacity={0.8}
                    stroke="#fff"
                    strokeWidth="0.5"
                  />
                );
              })}

              {/* Irrigation Coverage Circles (only in irrigation mode) */}
              {viewMode === "irrigation" && irrigationPoints.map((point, index) => (
                <g key={`irrigation-${index}`}>
                  <circle
                    cx={point.x * 3}
                    cy={point.y * 2}
                    r={point.coverage}
                    fill="#3b82f6"
                    opacity="0.2"
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                  <circle
                    cx={point.x * 3}
                    cy={point.y * 2}
                    r="5"
                    fill="#3b82f6"
                  />
                </g>
              ))}
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/95 p-3 rounded-lg shadow-lg">
              <div className="text-xs font-bold mb-2">
                {viewMode === "elevation" ? "Elevation (meters)" : 
                 viewMode === "drainage" ? "Drainage Quality" : 
                 "Irrigation Coverage"}
              </div>
              <div className="space-y-1 text-xs">
                {viewMode === "elevation" ? (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#10b981" }} />
                      <span>70m+ (High)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#84cc16" }} />
                      <span>55-70m</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#facc15" }} />
                      <span>45-55m</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#f59e0b" }} />
                      <span>35-45m</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#ef4444" }} />
                      <span>&lt;35m (Low)</span>
                    </div>
                  </>
                ) : viewMode === "drainage" ? (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#3b82f6" }} />
                      <span>Excellent</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#60a5fa" }} />
                      <span>Good</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#93c5fd" }} />
                      <span>Fair</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded" style={{ backgroundColor: "#dbeafe" }} />
                      <span>Poor</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full bg-blue-500" />
                      <span>Pump Station</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-blue-500" />
                      <span>Coverage Area</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Info Badge */}
            <div className="absolute top-4 right-4 bg-white/95 px-3 py-2 rounded-lg shadow-lg">
              <Badge variant="outline">320 Acres Total</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Elevation Zone Details */}
      <Card>
        <CardHeader>
          <CardTitle>Elevation Zone Analysis</CardTitle>
          <CardDescription>
            Detailed topography metrics for each field zone
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {elevationZones.map((zone, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">{zone.name}</h4>
                  <Badge variant="outline">{zone.slope} Slope</Badge>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Min Elevation</div>
                    <div className="font-bold flex items-center gap-1">
                      <TrendingDown className="h-3 w-3" />
                      {zone.minElev}m
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Max Elevation</div>
                    <div className="font-bold flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {zone.maxElev}m
                    </div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Avg Elevation</div>
                    <div className="font-bold">{zone.avgElev}m</div>
                  </div>
                  <div>
                    <div className="text-muted-foreground">Drainage</div>
                    <Badge 
                      variant={zone.drainage === "Excellent" ? "default" : "outline"}
                      className="mt-1"
                    >
                      {zone.drainage}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Irrigation Coverage Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="h-5 w-5" />
            Irrigation Infrastructure
          </CardTitle>
          <CardDescription>
            Water pump stations and coverage analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {irrigationPoints.map((point, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">{point.name}</h4>
                  <Badge variant="default" className="bg-blue-500">Active</Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Coverage Area:</span>
                    <span className="font-bold">{point.coverage} acres</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Water Flow:</span>
                    <span className="font-bold">2,500 L/hr</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Efficiency:</span>
                    <span className="font-bold text-green-600">92%</span>
                  </div>
                </div>
                <Button className="w-full" size="sm" variant="outline">
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Drainage Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle>AI Recommendations</CardTitle>
          <CardDescription>
            Topography-based farming suggestions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              {
                title: "Optimize Planting Patterns",
                description: "Plant water-intensive crops in lower elevation zones (Field A-South, Field B-West) for natural irrigation efficiency.",
                priority: "high"
              },
              {
                title: "Install Additional Drainage",
                description: "Field C-Center has flat terrain. Consider installing subsurface drainage to prevent waterlogging during monsoon.",
                priority: "medium"
              },
              {
                title: "Terracing Opportunity",
                description: "Field B-West steep slopes could benefit from terracing to reduce soil erosion and improve water retention.",
                priority: "medium"
              },
              {
                title: "Irrigation Expansion",
                description: "Current coverage is 85%. Adding one pump station near Field A-South would achieve 98% coverage.",
                priority: "low"
              }
            ].map((rec, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  rec.priority === "high" ? "bg-red-50 border-red-500" :
                  rec.priority === "medium" ? "bg-yellow-50 border-yellow-500" :
                  "bg-blue-50 border-blue-500"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold">{rec.title}</h4>
                  <Badge variant={rec.priority === "high" ? "destructive" : "outline"}>
                    {rec.priority.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
