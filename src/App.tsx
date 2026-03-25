import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { FieldScanning } from "./components/FieldScanning";
import { NutrientAnalysis } from "./components/NutrientAnalysis";
import { CropPlanning } from "./components/CropPlanning";
import { EquipmentManagement } from "./components/EquipmentManagement";
import { ThreatMonitoring } from "./components/ThreatMonitoring";
import { ExecutionTracking } from "./components/ExecutionTracking";
import { WasteManagement } from "./components/WasteManagement";
import { InteractiveFieldMap } from "./components/InteractiveFieldMap";
import { LiveDroneFeeds } from "./components/LiveDroneFeeds";
import { WeatherWidget } from "./components/WeatherWidget";
import { TerrainVisualization } from "./components/TerrainVisualization";
import { QuickActions } from "./components/QuickActions";
import { NotificationCenter } from "./components/NotificationCenter";
import { ComparisonTools } from "./components/ComparisonTools";
import { CostCalculator } from "./components/CostCalculator";
import { Marketplace } from "./components/Marketplace";
import { HistoricalTimeline } from "./components/HistoricalTimeline";
import { VoiceCommands } from "./components/VoiceCommands";
import { Toaster } from "sonner@2.0.3";
import { 
  Scan, 
  FlaskConical, 
  Calendar, 
  Wrench, 
  Shield, 
  Play, 
  Recycle,
  Satellite,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Settings,
  MapPin,
  Camera,
  Cloud,
  Mountain,
  Zap,
  Bell,
  BarChart3,
  Calculator,
  ShoppingCart,
  Clock,
  Mic
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");

  const overviewStats = [
    {
      title: "Field Coverage",
      value: "320 acres",
      change: "+5.2%",
      trend: "up",
      icon: <Satellite className="h-5 w-5" />
    },
    {
      title: "Avg Soil Health",
      value: "87%",
      change: "+3.1%", 
      trend: "up",
      icon: <FlaskConical className="h-5 w-5" />
    },
    {
      title: "Active Threats",
      value: "4",
      change: "-2",
      trend: "down",
      icon: <AlertTriangle className="h-5 w-5" />
    },
    {
      title: "Tasks Completed",
      value: "28/32",
      change: "+6",
      trend: "up",
      icon: <CheckCircle className="h-5 w-5" />
    }
  ];

  const recentAlerts = [
    {
      type: "critical",
      message: "Corn Rootworm detected in Field A - North Section",
      time: "2 hours ago",
      action: "Treatment in progress"
    },
    {
      type: "warning", 
      message: "Nitrogen levels below optimal in Field A - South Border",
      time: "4 hours ago",
      action: "Fertilizer scheduled"
    },
    {
      type: "info",
      message: "Soybean planting completed successfully",
      time: "6 hours ago",
      action: "Monitoring growth"
    },
    {
      type: "success",
      message: "Premium compost batch ready for sale",
      time: "8 hours ago",
      action: "Buyers notified"
    }
  ];

  const aiInsights = [
    {
      title: "Optimal Harvest Window",
      insight: "AI models predict optimal harvest for Field B corn will be in 18-21 days, weather permitting.",
      confidence: 94
    },
    {
      title: "Soil Health Projection",
      insight: "Current rotation plan will improve overall soil nitrogen by 15% over next 2 years.",
      confidence: 87
    },
    {
      title: "Revenue Optimization",
      insight: "Switching 20% of compost production to specialty humus could increase revenue by ₹2,68,800 annually.",
      confidence: 91
    }
  ];

  const getAlertColor = (type: string) => {
    switch (type) {
      case "critical": return "destructive";
      case "warning": return "default";
      case "info": return "secondary";
      case "success": return "outline";
      default: return "outline";
    }
  };

  const getTrendColor = (trend: string) => {
    return trend === "up" ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 bg-green-600 rounded-lg flex items-center justify-center">
                <Satellite className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">KRESHI</h1>
                <p className="text-sm text-muted-foreground">Intelligent Agricultural Land Management System</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="default" className="bg-green-500">
                ● System Online
              </Badge>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-1" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="space-y-3">
            {/* Primary Navigation */}
            <TabsList className="grid w-full grid-cols-8">
              <TabsTrigger value="overview" className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="scanning" className="flex items-center gap-1">
                <Scan className="h-4 w-4" />
                Scanning
              </TabsTrigger>
              <TabsTrigger value="analysis" className="flex items-center gap-1">
                <FlaskConical className="h-4 w-4" />
                Analysis
              </TabsTrigger>
              <TabsTrigger value="planning" className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                Planning
              </TabsTrigger>
              <TabsTrigger value="equipment" className="flex items-center gap-1">
                <Wrench className="h-4 w-4" />
                Equipment
              </TabsTrigger>
              <TabsTrigger value="threats" className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                Threats
              </TabsTrigger>
              <TabsTrigger value="execution" className="flex items-center gap-1">
                <Play className="h-4 w-4" />
                Execution
              </TabsTrigger>
              <TabsTrigger value="waste" className="flex items-center gap-1">
                <Recycle className="h-4 w-4" />
                Waste
              </TabsTrigger>
            </TabsList>

            {/* New Features Navigation */}
            <TabsList className="grid w-full grid-cols-9">
              <TabsTrigger value="fieldmap" className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                Field Map
              </TabsTrigger>
              <TabsTrigger value="dronefeeds" className="flex items-center gap-1">
                <Camera className="h-4 w-4" />
                Live Feeds
              </TabsTrigger>
              <TabsTrigger value="weather" className="flex items-center gap-1">
                <Cloud className="h-4 w-4" />
                Weather
              </TabsTrigger>
              <TabsTrigger value="terrain" className="flex items-center gap-1">
                <Mountain className="h-4 w-4" />
                Terrain
              </TabsTrigger>
              <TabsTrigger value="quickactions" className="flex items-center gap-1">
                <Zap className="h-4 w-4" />
                Actions
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex items-center gap-1">
                <Bell className="h-4 w-4" />
                Alerts
              </TabsTrigger>
              <TabsTrigger value="analytics" className="flex items-center gap-1">
                <BarChart3 className="h-4 w-4" />
                Analytics
              </TabsTrigger>
              <TabsTrigger value="roi" className="flex items-center gap-1">
                <Calculator className="h-4 w-4" />
                ROI
              </TabsTrigger>
              <TabsTrigger value="marketplace" className="flex items-center gap-1">
                <ShoppingCart className="h-4 w-4" />
                Market
              </TabsTrigger>
            </TabsList>

            {/* Additional Features Navigation */}
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="timeline" className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                Historical Timeline
              </TabsTrigger>
              <TabsTrigger value="voice" className="flex items-center gap-1">
                <Mic className="h-4 w-4" />
                Voice Commands
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="space-y-6">
            {/* Overview Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {overviewStats.map((stat, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">{stat.title}</p>
                        <p className="text-2xl font-bold">{stat.value}</p>
                        <p className={`text-sm ${getTrendColor(stat.trend)}`}>
                          {stat.change} vs last week
                        </p>
                      </div>
                      <div className="text-muted-foreground">
                        {stat.icon}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Recent Alerts & Notifications
                  </CardTitle>
                  <CardDescription>
                    Latest system notifications and required actions
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentAlerts.map((alert, index) => (
                      <div key={index} className="flex items-center gap-3 p-3 border rounded-lg">
                        <Badge variant={getAlertColor(alert.type)}>
                          {alert.type.toUpperCase()}
                        </Badge>
                        <div className="flex-1">
                          <p className="text-sm font-medium">{alert.message}</p>
                          <div className="flex justify-between text-xs text-muted-foreground mt-1">
                            <span>{alert.time}</span>
                            <span>{alert.action}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* AI Insights */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    AI-Generated Insights
                  </CardTitle>
                  <CardDescription>
                    Machine learning predictions and recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiInsights.map((insight, index) => (
                      <div key={index} className="p-4 border rounded-lg space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium">{insight.title}</h4>
                          <Badge variant="outline">{insight.confidence}% confidence</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{insight.insight}</p>
                        <Button size="sm" variant="outline" className="w-full">
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status & Performance</CardTitle>
                <CardDescription>
                  Current status of all agricultural monitoring systems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { system: "Multispectral Imaging", status: "operational", uptime: "99.8%" },
                    { system: "Hyperspectral Analysis", status: "operational", uptime: "98.2%" },
                    { system: "Solar Drone Fleet", status: "active", uptime: "97.5%" },
                    { system: "AI Processing Engine", status: "operational", uptime: "99.9%" }
                  ].map((system, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-sm">{system.system}</h4>
                        <div className="h-3 w-3 rounded-full bg-green-500"></div>
                      </div>
                      <p className="text-xs text-muted-foreground">Uptime: {system.uptime}</p>
                      <Badge variant="default" className="mt-1 text-xs">
                        {system.status.toUpperCase()}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="scanning">
            <FieldScanning />
          </TabsContent>

          <TabsContent value="analysis">
            <NutrientAnalysis />
          </TabsContent>

          <TabsContent value="planning">
            <CropPlanning />
          </TabsContent>

          <TabsContent value="equipment">
            <EquipmentManagement />
          </TabsContent>

          <TabsContent value="threats">
            <ThreatMonitoring />
          </TabsContent>

          <TabsContent value="execution">
            <ExecutionTracking />
          </TabsContent>

          <TabsContent value="waste">
            <WasteManagement />
          </TabsContent>

          <TabsContent value="fieldmap">
            <InteractiveFieldMap />
          </TabsContent>

          <TabsContent value="dronefeeds">
            <LiveDroneFeeds />
          </TabsContent>

          <TabsContent value="weather">
            <WeatherWidget />
          </TabsContent>

          <TabsContent value="terrain">
            <TerrainVisualization />
          </TabsContent>

          <TabsContent value="quickactions">
            <QuickActions />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationCenter />
          </TabsContent>

          <TabsContent value="analytics">
            <ComparisonTools />
          </TabsContent>

          <TabsContent value="roi">
            <CostCalculator />
          </TabsContent>

          <TabsContent value="marketplace">
            <Marketplace />
          </TabsContent>

          <TabsContent value="timeline">
            <HistoricalTimeline />
          </TabsContent>

          <TabsContent value="voice">
            <VoiceCommands />
          </TabsContent>
        </Tabs>
      </div>
      <Toaster position="top-right" richColors />
    </div>
  );
}