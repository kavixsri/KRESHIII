import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { PlayCircle, PauseCircle, CheckCircle, Clock, MapPin, Zap, Plane, Settings } from "lucide-react";

export function ExecutionTracking() {
  const currentOperations = [
    {
      id: "OP-001",
      task: "Nitrogen Fertilizer Application",
      field: "Field A - North Section",
      status: "in-progress",
      progress: 68,
      startTime: "2025-01-15 08:30",
      estimatedCompletion: "2025-01-15 14:30",
      equipment: "Solar Drone Fleet #1",
      operator: "AI Autopilot",
      priority: "high"
    },
    {
      id: "OP-002", 
      task: "Corn Seed Planting",
      field: "Field B - Central Area",
      status: "scheduled",
      progress: 0,
      startTime: "2025-01-16 06:00",
      estimatedCompletion: "2025-01-16 16:00",
      equipment: "Solar Seeding Drone #2",
      operator: "AI Autopilot",
      priority: "high"
    },
    {
      id: "OP-003",
      task: "Pest Treatment - Rootworm",
      field: "Field A - South Border",
      status: "completed",
      progress: 100,
      startTime: "2025-01-14 10:00",
      estimatedCompletion: "2025-01-14 12:30",
      equipment: "Precision Sprayer Drone",
      operator: "AI Autopilot",
      priority: "critical"
    },
    {
      id: "OP-004",
      task: "Soil Moisture Assessment",
      field: "Field C - All Sections",
      status: "in-progress",
      progress: 45,
      startTime: "2025-01-15 07:00",
      estimatedCompletion: "2025-01-15 11:00",
      equipment: "Multispectral Scanner",
      operator: "AI Monitoring",
      priority: "medium"
    }
  ];

  const droneFleetStatus = [
    {
      id: "DRONE-SEED-01",
      type: "Solar Seeding Drone",
      status: "active",
      currentTask: "Nitrogen Application",
      location: "Field A - North",
      battery: 85,
      efficiency: 94,
      seedsLoaded: 850,
      seedCapacity: 1000,
      flightTime: "3.2 hours",
      area: "12.5 acres"
    },
    {
      id: "DRONE-SEED-02",
      type: "Solar Seeding Drone", 
      status: "charging",
      currentTask: "Standby",
      location: "Charging Station",
      battery: 45,
      efficiency: 92,
      seedsLoaded: 950,
      seedCapacity: 1000,
      flightTime: "2.8 hours",
      area: "0 acres"
    },
    {
      id: "DRONE-SPRAY-01",
      type: "Precision Sprayer",
      status: "maintenance",
      currentTask: "Maintenance",
      location: "Service Bay",
      battery: 100,
      efficiency: 88,
      tankLevel: 0,
      tankCapacity: 50,
      flightTime: "0 hours",
      area: "0 acres"
    },
    {
      id: "DRONE-SCAN-01",
      type: "Multispectral Scanner",
      status: "active",
      currentTask: "Soil Assessment",
      location: "Field C - Central",
      battery: 72,
      efficiency: 96,
      dataCollected: "2.1 GB",
      storageCapacity: "4 GB",
      flightTime: "2.1 hours",
      area: "8.3 acres"
    }
  ];

  const executionMetrics = [
    { metric: "Tasks Completed Today", value: 8, target: 12, unit: "tasks" },
    { metric: "Field Coverage", value: 245, target: 320, unit: "acres" },
    { metric: "Seed Deployment", value: 15600, target: 20000, unit: "seeds" },
    { metric: "Treatment Applications", value: 6, target: 8, unit: "treatments" }
  ];

  const dailyProgress = [
    { hour: "06:00", completed: 0, planned: 2 },
    { hour: "08:00", completed: 1, planned: 4 },
    { hour: "10:00", completed: 3, planned: 6 },
    { hour: "12:00", completed: 5, planned: 8 },
    { hour: "14:00", completed: 7, planned: 10 },
    { hour: "16:00", completed: 8, planned: 12 },
    { hour: "18:00", completed: 8, planned: 12 }
  ];

  const weeklyExecution = [
    { day: "Mon", scheduled: 15, completed: 14, efficiency: 93 },
    { day: "Tue", scheduled: 18, completed: 16, efficiency: 89 },
    { day: "Wed", scheduled: 12, completed: 12, efficiency: 100 },
    { day: "Thu", scheduled: 20, completed: 18, efficiency: 90 },
    { day: "Fri", scheduled: 16, completed: 15, efficiency: 94 },
    { day: "Sat", scheduled: 10, completed: 9, efficiency: 90 },
    { day: "Sun", scheduled: 8, completed: 8, efficiency: 100 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-500";
      case "in-progress": return "bg-blue-500";
      case "scheduled": return "bg-yellow-500";
      case "active": return "bg-green-500";
      case "charging": return "bg-orange-500";
      case "maintenance": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed": return "default";
      case "in-progress": return "secondary";
      case "scheduled": return "outline";
      case "critical": return "destructive";
      default: return "outline";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "destructive";
      case "high": return "default";
      case "medium": return "secondary";
      case "low": return "outline";
      default: return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "in-progress": return <PlayCircle className="h-4 w-4 text-blue-500" />;
      case "scheduled": return <Clock className="h-4 w-4 text-yellow-500" />;
      default: return <PauseCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Execution Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {executionMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{metric.metric}</p>
                <p className="text-2xl font-bold">{metric.value.toLocaleString()}</p>
                <div className="flex justify-between text-xs">
                  <span>Target: {metric.target.toLocaleString()} {metric.unit}</span>
                  <span>{Math.round((metric.value / metric.target) * 100)}%</span>
                </div>
                <Progress value={(metric.value / metric.target) * 100} className="h-2" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Operations */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5" />
              Current Operations
            </CardTitle>
            <CardDescription>
              Real-time execution of AI-generated plans
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentOperations.map((operation) => (
                <div key={operation.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(operation.status)}
                      <h4 className="font-medium">{operation.task}</h4>
                      <Badge variant={getPriorityColor(operation.priority)}>
                        {operation.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <Badge variant={getStatusBadge(operation.status)}>
                      {operation.status.replace("-", " ").toUpperCase()}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Field:</span>
                      <span>{operation.field}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Equipment:</span>
                      <span>{operation.equipment}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Started:</span>
                      <span>{operation.startTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">ETA:</span>
                      <span>{operation.estimatedCompletion}</span>
                    </div>
                  </div>
                  
                  {operation.status === "in-progress" && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{operation.progress}%</span>
                      </div>
                      <Progress value={operation.progress} className="w-full" />
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center pt-2 border-t">
                    <span className="text-sm text-muted-foreground">Operator: {operation.operator}</span>
                    <div className="flex gap-2">
                      {operation.status === "in-progress" && (
                        <Button size="sm" variant="outline">
                          <PauseCircle className="h-3 w-3 mr-1" />
                          Pause
                        </Button>
                      )}
                      <Button size="sm" variant="outline">
                        <Settings className="h-3 w-3 mr-1" />
                        Settings
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Solar Drone Fleet */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5" />
              Solar Drone Fleet Status
            </CardTitle>
            <CardDescription>
              Autonomous solar-powered execution units
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {droneFleetStatus.map((drone) => (
                <div key={drone.id} className="p-3 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${getStatusColor(drone.status)}`} />
                      <h4 className="font-medium text-sm">{drone.id}</h4>
                      <Badge variant="outline" className="text-xs">{drone.type}</Badge>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Zap className="h-3 w-3" />
                      {drone.battery}%
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Task: </span>
                      <span className="font-medium">{drone.currentTask}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Location: </span>
                      <span>{drone.location}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Efficiency: </span>
                      <span>{drone.efficiency}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Flight Time: </span>
                      <span>{drone.flightTime}</span>
                    </div>
                  </div>
                  
                  {drone.type === "Solar Seeding Drone" && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Seeds Loaded</span>
                        <span>{drone.seedsLoaded}/{drone.seedCapacity}</span>
                      </div>
                      <Progress value={(drone.seedsLoaded / drone.seedCapacity) * 100} className="h-2" />
                    </div>
                  )}
                  
                  {drone.type === "Multispectral Scanner" && (
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span>Data Storage</span>
                        <span>{drone.dataCollected}/{drone.storageCapacity}</span>
                      </div>
                      <Progress value={(parseFloat(drone.dataCollected) / parseFloat(drone.storageCapacity)) * 100} className="h-2" />
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted-foreground">Coverage: {drone.area}</span>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      <span>Live Tracking</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Progress</CardTitle>
            <CardDescription>
              Hourly execution tracking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dailyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="hour" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={3} name="Completed" />
                <Line type="monotone" dataKey="planned" stroke="#6B7280" strokeWidth={2} strokeDasharray="5 5" name="Planned" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Weekly Execution */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Execution Efficiency</CardTitle>
            <CardDescription>
              Task completion rates by day
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyExecution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="scheduled" fill="#E5E7EB" name="Scheduled" />
                <Bar dataKey="completed" fill="#10B981" name="Completed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Autonomous Execution Log */}
      <Card>
        <CardHeader>
          <CardTitle>Autonomous Execution Log</CardTitle>
          <CardDescription>
            Recent AI-driven automated tasks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { time: "14:32", action: "Nitrogen application completed on Field A - North Section", result: "Success", acres: "12.5" },
              { time: "13:15", action: "Pest treatment applied to rootworm infestation", result: "Success", acres: "3.2" },
              { time: "11:45", action: "Soil moisture assessment completed", result: "Success", acres: "25.0" },
              { time: "10:20", action: "Seed planting initiated on Field B - Central Area", result: "In Progress", acres: "18.5" },
              { time: "09:05", action: "Drone fleet solar charging cycle completed", result: "Success", acres: "N/A" },
              { time: "08:30", action: "Daily field scanning and analysis started", result: "Success", acres: "45.0" }
            ].map((log, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-sm text-muted-foreground font-mono">{log.time}</div>
                  <div className="text-sm">{log.action}</div>
                </div>
                <div className="flex items-center gap-2">
                  {log.acres !== "N/A" && (
                    <span className="text-xs text-muted-foreground">{log.acres} acres</span>
                  )}
                  <Badge variant={log.result === "Success" ? "default" : "secondary"}>
                    {log.result}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}