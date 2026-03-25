import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Wrench, Calendar, DollarSign, TrendingUp, AlertTriangle, CheckCircle, Zap, Truck } from "lucide-react";

export function EquipmentManagement() {
  const equipmentInventory = [
    {
      id: "EQ-001",
      name: "John Deere 8R 410 Tractor",
      category: "Primary Equipment",
      status: "operational",
      efficiency: 92,
      lastMaintenance: "2025-01-10",
      nextMaintenance: "2025-04-10",
      utilizationRate: 78,
      fuelType: "Diesel",
      costPerHour: 7140,
      recommended: true,
      purpose: "Heavy field operations, planting"
    },
    {
      id: "EQ-002", 
      name: "Case IH Precision Planter",
      category: "Planting Equipment",
      status: "operational",
      efficiency: 88,
      lastMaintenance: "2025-01-05",
      nextMaintenance: "2025-03-05",
      utilizationRate: 65,
      fuelType: "Hydraulic",
      costPerHour: 3780,
      recommended: true,
      purpose: "Precision seed placement"
    },
    {
      id: "EQ-003",
      name: "Kuhn Krause Cultivator",
      category: "Soil Preparation",
      status: "maintenance",
      efficiency: 75,
      lastMaintenance: "2024-12-15",
      nextMaintenance: "2025-02-15",
      utilizationRate: 45,
      fuelType: "Hydraulic",
      costPerHour: 2688,
      recommended: false,
      purpose: "Soil tillage and preparation"
    },
    {
      id: "EQ-004",
      name: "Solar Irrigation System",
      category: "Irrigation",
      status: "operational",
      efficiency: 96,
      lastMaintenance: "2025-01-12",
      nextMaintenance: "2025-07-12",
      utilizationRate: 85,
      fuelType: "Solar",
      costPerHour: 1008,
      recommended: true,
      purpose: "Automated water management"
    },
    {
      id: "EQ-005",
      name: "Autonomous Harvester",
      category: "Harvesting",
      status: "operational",
      efficiency: 94,
      lastMaintenance: "2025-01-08",
      nextMaintenance: "2025-04-08",
      utilizationRate: 82,
      fuelType: "Hybrid",
      costPerHour: 10500,
      recommended: true,
      purpose: "Automated crop harvesting"
    }
  ];

  const aiRecommendations = [
    {
      type: "upgrade",
      priority: "high",
      title: "Replace Cultivator with GPS-Guided Model",
      description: "Current cultivator efficiency (75%) is below optimal. GPS-guided model would increase precision and reduce fuel consumption by 25%.",
      estimatedCost: "₹71,40,000",
      roi: "18 months",
      impact: "25% fuel savings, 15% better soil preparation"
    },
    {
      type: "addition",
      priority: "medium", 
      title: "Add Variable Rate Fertilizer Spreader",
      description: "Based on nutrient analysis, variable rate application would optimize fertilizer use and reduce costs.",
      estimatedCost: "₹37,80,000",
      roi: "24 months",
      impact: "30% fertilizer savings, improved soil health"
    },
    {
      type: "maintenance",
      priority: "high",
      title: "Scheduled Maintenance Alert",
      description: "Cultivator maintenance is overdue. Immediate attention required to prevent breakdown during planting season.",
      estimatedCost: "₹2,94,000",
      roi: "Immediate",
      impact: "Prevent ₹21,00,000 potential loss from breakdown"
    }
  ];

  const utilizationStats = [
    { month: "Jan", tractors: 65, planters: 45, harvesters: 85 },
    { month: "Feb", tractors: 70, planters: 50, harvesters: 80 },
    { month: "Mar", tractors: 85, planters: 90, harvesters: 75 },
    { month: "Apr", tractors: 95, planters: 95, harvesters: 70 },
    { month: "May", tractors: 90, planters: 85, harvesters: 65 },
    { month: "Jun", tractors: 85, planters: 70, harvesters: 90 }
  ];

  const maintenanceSchedule = [
    { equipment: "John Deere 8R 410", date: "2025-02-15", type: "Routine", status: "scheduled" },
    { equipment: "Case IH Planter", date: "2025-03-05", type: "Routine", status: "scheduled" },
    { equipment: "Kuhn Krause Cultivator", date: "2025-01-25", type: "Repair", status: "overdue" },
    { equipment: "Solar Irrigation", date: "2025-07-12", type: "Annual", status: "scheduled" },
    { equipment: "Autonomous Harvester", date: "2025-04-08", type: "Routine", status: "scheduled" }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational": return "bg-green-500";
      case "maintenance": return "bg-orange-500";
      case "repair": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "outline";
    }
  };

  const getMaintenanceStatusColor = (status: string) => {
    switch (status) {
      case "scheduled": return "default";
      case "overdue": return "destructive";
      case "completed": return "secondary";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Equipment Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Equipment</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Wrench className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Operational</p>
                <p className="text-2xl font-bold text-green-600">9</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Efficiency</p>
                <p className="text-2xl font-bold">89%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Costs</p>
                <p className="text-2xl font-bold">₹23.5L</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            AI Equipment Recommendations
          </CardTitle>
          <CardDescription>
            Optimization suggestions based on field data and usage patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {aiRecommendations.map((rec, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant={getPriorityColor(rec.priority)}>
                      {rec.priority.toUpperCase()}
                    </Badge>
                    <Badge variant="outline">
                      {rec.type.charAt(0).toUpperCase() + rec.type.slice(1)}
                    </Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{rec.estimatedCost}</p>
                    <p className="text-xs text-muted-foreground">ROI: {rec.roi}</p>
                  </div>
                </div>
                <h4 className="font-medium">{rec.title}</h4>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-green-600">{rec.impact}</span>
                  <Button size="sm" variant="outline">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Equipment Inventory */}
        <Card>
          <CardHeader>
            <CardTitle>Equipment Inventory</CardTitle>
            <CardDescription>
              Current equipment status and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {equipmentInventory.map((equipment) => (
                <div key={equipment.id} className="p-3 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${getStatusColor(equipment.status)}`} />
                      <h4 className="font-medium text-sm">{equipment.name}</h4>
                      {equipment.recommended && <Badge variant="default" className="text-xs">AI Recommended</Badge>}
                    </div>
                    <Badge variant="outline" className="text-xs">{equipment.category}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Efficiency: </span>
                      <span className="font-medium">{equipment.efficiency}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Cost/Hr: </span>
                      <span className="font-medium">₹{equipment.costPerHour}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Utilization Rate</span>
                      <span>{equipment.utilizationRate}%</span>
                    </div>
                    <Progress value={equipment.utilizationRate} className="h-2" />
                  </div>
                  
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{equipment.purpose}</span>
                    <div className="flex items-center gap-1">
                      {equipment.fuelType === 'Solar' ? (
                        <Zap className="h-3 w-3 text-green-500" />
                      ) : (
                        <Truck className="h-3 w-3 text-gray-500" />
                      )}
                      <span>{equipment.fuelType}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Maintenance Schedule
            </CardTitle>
            <CardDescription>
              Upcoming and overdue maintenance tasks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {maintenanceSchedule.map((task, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <h4 className="font-medium text-sm">{task.equipment}</h4>
                    <p className="text-xs text-muted-foreground">{task.type} maintenance</p>
                    <p className="text-xs">{task.date}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <Badge variant={getMaintenanceStatusColor(task.status)}>
                      {task.status}
                    </Badge>
                    {task.status === 'overdue' && (
                      <p className="text-xs text-red-600 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3" />
                        Action Required
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Image Gallery */}
      <Card>
        <CardHeader>
          <CardTitle>Equipment Gallery</CardTitle>
          <CardDescription>
            Visual overview of agricultural machinery
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1702563437324-eaeb112bef9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBlcXVpcG1lbnQlMjBmYXJtJTIwbWFjaGluZXJ5fGVufDF8fHx8MTc1ODcxNjcwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Farm machinery"
                className="w-full h-40 object-cover rounded-lg"
              />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="bg-black bg-opacity-70 text-white p-2 rounded text-sm">
                  <p className="font-medium">John Deere 8R 410</p>
                  <p className="text-xs opacity-90">Primary Field Operations</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1662585445239-6906fa73d9f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9wJTIwZmllbGQlMjBhZXJpYWwlMjB2aWV3fGVufDF8fHx8MTc1ODYxNjM5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Crop field monitoring"
                className="w-full h-40 object-cover rounded-lg"
              />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="bg-black bg-opacity-70 text-white p-2 rounded text-sm">
                  <p className="font-medium">Precision Planter</p>
                  <p className="text-xs opacity-90">Automated Seeding System</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1677126577258-1a82fdf1a976?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBkcm9uZSUyMGZpZWxkJTIwbW9uaXRvcmluZ3xlbnwxfHx8fDE3NTg3MTY2OTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Agricultural drone"
                className="w-full h-40 object-cover rounded-lg"
              />
              <div className="absolute bottom-2 left-2 right-2">
                <div className="bg-black bg-opacity-70 text-white p-2 rounded text-sm">
                  <p className="font-medium">Solar Seeding Drone</p>
                  <p className="text-xs opacity-90">Autonomous Planting</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}