import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Clock, Scan, Droplets, Bug, CheckCircle, AlertTriangle, Leaf, Plane } from "lucide-react";

interface TimelineEvent {
  id: number;
  date: string;
  time: string;
  type: string;
  title: string;
  description: string;
  field: string;
  status: string;
  outcome?: string;
}

export function HistoricalTimeline() {
  const events: TimelineEvent[] = [
    {
      id: 1,
      date: "Mar 24, 2026",
      time: "14:30",
      type: "scan",
      title: "Multispectral Scan Completed",
      description: "Drone Alpha completed full multispectral scan of Field A - North section",
      field: "Field A",
      status: "completed",
      outcome: "Soil health: 92%, No threats detected"
    },
    {
      id: 2,
      date: "Mar 24, 2026",
      time: "11:15",
      type: "treatment",
      title: "Pest Treatment Applied",
      description: "Organic pesticide applied to combat Corn Rootworm infestation",
      field: "Field A",
      status: "completed",
      outcome: "Treatment successful, pest levels reduced by 85%"
    },
    {
      id: 3,
      date: "Mar 23, 2026",
      time: "16:45",
      type: "threat",
      title: "Pest Detection Alert",
      description: "Corn Rootworm detected in Field A - North section during routine scan",
      field: "Field A",
      status: "resolved",
      outcome: "Treatment scheduled and executed"
    },
    {
      id: 4,
      date: "Mar 23, 2026",
      time: "09:00",
      type: "irrigation",
      title: "Irrigation Cycle Initiated",
      description: "Automated irrigation started based on soil moisture analysis",
      field: "Field B",
      status: "completed",
      outcome: "Moisture levels optimized to 72%"
    },
    {
      id: 5,
      date: "Mar 22, 2026",
      time: "13:20",
      type: "planting",
      title: "Soybean Planting Completed",
      description: "Solar drone fleet completed automated planting of soybeans",
      field: "Field B",
      status: "completed",
      outcome: "2.5 acres planted, 98% seed accuracy"
    },
    {
      id: 6,
      date: "Mar 21, 2026",
      time: "10:30",
      type: "fertilizer",
      title: "Nitrogen Fertilizer Applied",
      description: "Targeted fertilizer application to address nutrient deficiency",
      field: "Field A",
      status: "completed",
      outcome: "Nitrogen levels increased from 45% to 68%"
    },
    {
      id: 7,
      date: "Mar 20, 2026",
      time: "15:00",
      type: "scan",
      title: "Hyperspectral Analysis",
      description: "Detailed nutrient analysis across all field zones",
      field: "All Fields",
      status: "completed",
      outcome: "Low nitrogen detected in Field A - South"
    },
    {
      id: 8,
      date: "Mar 19, 2026",
      time: "08:45",
      type: "harvest",
      title: "Wheat Harvest Completed",
      description: "Field C wheat harvest finished ahead of schedule",
      field: "Field C",
      status: "completed",
      outcome: "6,250 kg/acre yield (2.5% above prediction)"
    },
    {
      id: 9,
      date: "Mar 18, 2026",
      time: "12:00",
      type: "maintenance",
      title: "Equipment Maintenance",
      description: "Routine maintenance on irrigation pump #2",
      field: "Infrastructure",
      status: "completed",
      outcome: "All systems operational"
    },
    {
      id: 10,
      date: "Mar 17, 2026",
      time: "14:15",
      type: "threat",
      title: "Weather Alert Received",
      description: "Heavy rainfall warning for next 48 hours",
      field: "All Fields",
      status: "monitored",
      outcome: "Operations adjusted, no damage sustained"
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "scan": return <Scan className="h-5 w-5 text-blue-500" />;
      case "treatment": return <Droplets className="h-5 w-5 text-green-500" />;
      case "threat": return <Bug className="h-5 w-5 text-red-500" />;
      case "irrigation": return <Droplets className="h-5 w-5 text-cyan-500" />;
      case "planting": return <Leaf className="h-5 w-5 text-green-600" />;
      case "fertilizer": return <Droplets className="h-5 w-5 text-amber-500" />;
      case "harvest": return <CheckCircle className="h-5 w-5 text-green-700" />;
      case "maintenance": return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      default: return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed": return <Badge className="bg-green-500">Completed</Badge>;
      case "resolved": return <Badge className="bg-blue-500">Resolved</Badge>;
      case "monitored": return <Badge variant="outline">Monitored</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filterByField = (field: string) => {
    if (field === "all") return events;
    return events.filter(e => e.field === field || e.field === "All Fields" || e.field === "Infrastructure");
  };

  const filterByType = (type: string) => {
    if (type === "all") return events;
    return events.filter(e => e.type === type);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Historical Activity Timeline
          </CardTitle>
          <CardDescription>
            Complete history of all farming activities, treatments, and outcomes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All Events</TabsTrigger>
              <TabsTrigger value="fieldA">Field A</TabsTrigger>
              <TabsTrigger value="fieldB">Field B</TabsTrigger>
              <TabsTrigger value="fieldC">Field C</TabsTrigger>
              <TabsTrigger value="system">System</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="mt-6">
              <TimelineView events={events} />
            </TabsContent>
            <TabsContent value="fieldA" className="mt-6">
              <TimelineView events={filterByField("Field A")} />
            </TabsContent>
            <TabsContent value="fieldB" className="mt-6">
              <TimelineView events={filterByField("Field B")} />
            </TabsContent>
            <TabsContent value="fieldC" className="mt-6">
              <TimelineView events={filterByField("Field C")} />
            </TabsContent>
            <TabsContent value="system" className="mt-6">
              <TimelineView events={filterByField("Infrastructure")} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Activity Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Scan className="h-8 w-8 text-blue-500" />
              <div>
                <div className="text-sm text-muted-foreground">Total Scans</div>
                <div className="text-2xl font-bold">47</div>
                <div className="text-xs text-green-600">This month</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Droplets className="h-8 w-8 text-green-500" />
              <div>
                <div className="text-sm text-muted-foreground">Treatments</div>
                <div className="text-2xl font-bold">23</div>
                <div className="text-xs text-green-600">98% success rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Bug className="h-8 w-8 text-red-500" />
              <div>
                <div className="text-sm text-muted-foreground">Threats Detected</div>
                <div className="text-2xl font-bold">12</div>
                <div className="text-xs text-green-600">All resolved</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-green-700" />
              <div>
                <div className="text-sm text-muted-foreground">Completed Tasks</div>
                <div className="text-2xl font-bold">156</div>
                <div className="text-xs text-green-600">This month</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Event Type Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Event Type Breakdown</CardTitle>
          <CardDescription>Activity distribution by category</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: "Scanning", count: 47, color: "bg-blue-500" },
              { type: "Treatment", count: 23, color: "bg-green-500" },
              { type: "Irrigation", count: 34, color: "bg-cyan-500" },
              { type: "Planting", count: 12, color: "bg-green-600" },
              { type: "Fertilization", count: 18, color: "bg-amber-500" },
              { type: "Harvest", count: 8, color: "bg-green-700" },
              { type: "Maintenance", count: 9, color: "bg-orange-500" },
              { type: "Threats", count: 12, color: "bg-red-500" }
            ].map((item, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-2">
                <div className={`${item.color} h-2 rounded-full`} />
                <div className="text-sm text-muted-foreground">{item.type}</div>
                <div className="text-2xl font-bold">{item.count}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function TimelineView({ events }: { events: TimelineEvent[] }) {
  const getIcon = (type: string) => {
    switch (type) {
      case "scan": return <Scan className="h-5 w-5 text-blue-500" />;
      case "treatment": return <Droplets className="h-5 w-5 text-green-500" />;
      case "threat": return <Bug className="h-5 w-5 text-red-500" />;
      case "irrigation": return <Droplets className="h-5 w-5 text-cyan-500" />;
      case "planting": return <Leaf className="h-5 w-5 text-green-600" />;
      case "fertilizer": return <Droplets className="h-5 w-5 text-amber-500" />;
      case "harvest": return <CheckCircle className="h-5 w-5 text-green-700" />;
      case "maintenance": return <AlertTriangle className="h-5 w-5 text-orange-500" />;
      default: return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed": return <Badge className="bg-green-500">Completed</Badge>;
      case "resolved": return <Badge className="bg-blue-500">Resolved</Badge>;
      case "monitored": return <Badge variant="outline">Monitored</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="relative space-y-4">
      {/* Timeline line */}
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

      {events.map((event, index) => (
        <div key={event.id} className="relative pl-14">
          {/* Timeline dot */}
          <div className="absolute left-4 top-4 w-4 h-4 rounded-full bg-background border-2 border-primary" />
          
          {/* Event card */}
          <div className="p-4 border rounded-lg hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                {getIcon(event.type)}
                <div>
                  <h4 className="font-bold">{event.title}</h4>
                  <div className="text-sm text-muted-foreground">
                    {event.date} at {event.time} • {event.field}
                  </div>
                </div>
              </div>
              {getStatusBadge(event.status)}
            </div>
            
            <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
            
            {event.outcome && (
              <div className="mt-2 p-2 bg-muted rounded text-sm">
                <span className="font-medium">Outcome:</span> {event.outcome}
              </div>
            )}

            <div className="flex gap-2 mt-3">
              <Button variant="outline" size="sm">View Details</Button>
              <Button variant="ghost" size="sm">Export Report</Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
