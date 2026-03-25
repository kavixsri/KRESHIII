import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Alert, AlertDescription } from "./ui/alert";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { AlertTriangle, Bug, Cloud, Thermometer, Droplets, Wind, Eye, Target } from "lucide-react";

export function ThreatMonitoring() {
  const currentThreats = [
    {
      id: "THR-001",
      type: "pest",
      name: "Corn Rootworm",
      severity: "high",
      confidence: 95,
      location: "Field A - North Section",
      detectedAt: "2025-01-15 14:30",
      description: "High concentration of adult beetles detected via spectral analysis",
      actionRequired: "Apply targeted insecticide within 48 hours",
      estimatedLoss: "₹7,14,000"
    },
    {
      id: "THR-002", 
      type: "disease",
      name: "Late Blight",
      severity: "medium",
      confidence: 78,
      location: "Field B - Central Area",
      detectedAt: "2025-01-14 09:15",
      description: "Early signs detected in hyperspectral imaging",
      actionRequired: "Increase ventilation, apply fungicide",
      estimatedLoss: "₹2,68,800"
    },
    {
      id: "THR-003",
      type: "weather",
      name: "Drought Stress",
      severity: "medium",
      confidence: 88,
      location: "Field C - South Section",
      detectedAt: "2025-01-13 16:45",
      description: "Moisture levels below optimal threshold",
      actionRequired: "Increase irrigation frequency",
      estimatedLoss: "₹2,35,200"
    },
    {
      id: "THR-004",
      type: "nutritional",
      name: "Nitrogen Deficiency",
      severity: "low",
      confidence: 92,
      location: "Field A - South Border",
      detectedAt: "2025-01-12 11:20",
      description: "Spectral signature indicates nitrogen stress",
      actionRequired: "Apply nitrogen-rich fertilizer",
      estimatedLoss: "₹1,26,000"
    }
  ];

  const threatHistory = [
    { week: "Week 1", pests: 2, diseases: 1, weather: 0, total: 3 },
    { week: "Week 2", pests: 3, diseases: 2, weather: 1, total: 6 },
    { week: "Week 3", pests: 1, diseases: 1, weather: 2, total: 4 },
    { week: "Week 4", pests: 4, diseases: 0, weather: 1, total: 5 },
    { week: "Week 5", pests: 2, diseases: 3, weather: 0, total: 5 },
    { week: "Week 6", pests: 3, diseases: 1, weather: 1, total: 5 }
  ];

  const environmentalData = [
    { time: "00:00", temperature: 18, humidity: 85, soilMoisture: 65 },
    { time: "04:00", temperature: 16, humidity: 88, soilMoisture: 64 },
    { time: "08:00", temperature: 22, humidity: 75, soilMoisture: 63 },
    { time: "12:00", temperature: 28, humidity: 55, soilMoisture: 62 },
    { time: "16:00", temperature: 30, humidity: 45, soilMoisture: 60 },
    { time: "20:00", temperature: 24, humidity: 65, soilMoisture: 61 }
  ];

  const detectionMethods = [
    {
      method: "Multispectral Imaging",
      accuracy: 94,
      coverage: "100% of fields",
      frequency: "Daily",
      detects: ["Pest infestations", "Disease symptoms", "Nutrient deficiencies"]
    },
    {
      method: "Hyperspectral Analysis",
      accuracy: 97,
      coverage: "75% of fields", 
      frequency: "Weekly",
      detects: ["Early disease detection", "Chemical composition", "Stress indicators"]
    },
    {
      method: "Weather Monitoring",
      accuracy: 91,
      coverage: "All locations",
      frequency: "Real-time",
      detects: ["Temperature extremes", "Humidity issues", "Wind damage"]
    },
    {
      method: "Soil Sensors",
      accuracy: 89,
      coverage: "Key zones",
      frequency: "Continuous",
      detects: ["Moisture levels", "pH changes", "Nutrient depletion"]
    }
  ];

  const treatmentProtocols = [
    {
      threat: "Corn Rootworm",
      treatment: "Targeted Insecticide Application",
      method: "Drone spraying with precision targeting",
      timeline: "24-48 hours",
      cost: "₹37,800",
      effectiveness: "95%"
    },
    {
      threat: "Late Blight",
      treatment: "Copper-based Fungicide",
      method: "Ground application with increased ventilation",
      timeline: "Immediate",
      cost: "₹23,520",
      effectiveness: "88%"
    },
    {
      threat: "Drought Stress",
      treatment: "Irrigation Adjustment",
      method: "Smart irrigation system activation",
      timeline: "Immediate",
      cost: "₹10,080",
      effectiveness: "92%"
    },
    {
      threat: "Nitrogen Deficiency",
      treatment: "Nitrogen Fertilizer",
      method: "Variable rate application",
      timeline: "Within 1 week",
      cost: "₹26,880",
      effectiveness: "89%"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "outline";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "pest": return <Bug className="h-4 w-4" />;
      case "disease": return <AlertTriangle className="h-4 w-4" />;
      case "weather": return <Cloud className="h-4 w-4" />;
      case "nutritional": return <Droplets className="h-4 w-4" />;
      default: return <Eye className="h-4 w-4" />;
    }
  };

  const getThreatTypeColor = (type: string) => {
    switch (type) {
      case "pest": return "#EF4444";
      case "disease": return "#F59E0B";
      case "weather": return "#3B82F6";
      case "nutritional": return "#10B981";
      default: return "#6B7280";
    }
  };

  const highThreat = currentThreats.find(threat => threat.severity === "high");

  return (
    <div className="space-y-6">
      {/* Critical Alert */}
      {highThreat && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Critical Threat Detected:</strong> {highThreat.name} in {highThreat.location}. 
            Immediate action required - {highThreat.actionRequired}. 
            Estimated loss: {highThreat.estimatedLoss}
          </AlertDescription>
        </Alert>
      )}

      {/* Monitoring Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Threats</p>
                <p className="text-2xl font-bold text-red-600">{currentThreats.length}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Detection Accuracy</p>
                <p className="text-2xl font-bold">94%</p>
              </div>
              <Target className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Field Coverage</p>
                <p className="text-2xl font-bold">100%</p>
              </div>
              <Eye className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Potential Savings</p>
                <p className="text-2xl font-bold">₹13.4L</p>
              </div>
              <Thermometer className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current Threats */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Current Threats
            </CardTitle>
            <CardDescription>
              Real-time threat detection and analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {currentThreats.map((threat) => (
                <div key={threat.id} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getTypeIcon(threat.type)}
                      <h4 className="font-medium">{threat.name}</h4>
                      <Badge variant={getSeverityColor(threat.severity)}>
                        {threat.severity.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{threat.confidence}%</p>
                      <p className="text-xs text-muted-foreground">confidence</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <p><span className="font-medium">Location:</span> {threat.location}</p>
                    <p><span className="font-medium">Detected:</span> {threat.detectedAt}</p>
                    <p className="text-muted-foreground">{threat.description}</p>
                  </div>
                  
                  <div className="flex justify-between items-center pt-2 border-t">
                    <div>
                      <p className="text-sm font-medium text-red-600">Est. Loss: {threat.estimatedLoss}</p>
                      <p className="text-xs text-muted-foreground">{threat.actionRequired}</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Take Action
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Environmental Monitoring */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Thermometer className="h-5 w-5" />
              Environmental Conditions
            </CardTitle>
            <CardDescription>
              Real-time environmental monitoring (24h)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={environmentalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="temperature" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} name="Temperature (°C)" />
                <Area type="monotone" dataKey="humidity" stackId="2" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} name="Humidity (%)" />
                <Area type="monotone" dataKey="soilMoisture" stackId="3" stroke="#10B981" fill="#10B981" fillOpacity={0.3} name="Soil Moisture (%)" />
              </AreaChart>
            </ResponsiveContainer>
            
            <div className="grid grid-cols-3 gap-4 mt-4">
              <div className="text-center p-2 border rounded">
                <Thermometer className="h-4 w-4 mx-auto mb-1 text-red-500" />
                <p className="text-sm font-medium">30°C</p>
                <p className="text-xs text-muted-foreground">Temperature</p>
              </div>
              <div className="text-center p-2 border rounded">
                <Droplets className="h-4 w-4 mx-auto mb-1 text-blue-500" />
                <p className="text-sm font-medium">45%</p>
                <p className="text-xs text-muted-foreground">Humidity</p>
              </div>
              <div className="text-center p-2 border rounded">
                <Wind className="h-4 w-4 mx-auto mb-1 text-green-500" />
                <p className="text-sm font-medium">60%</p>
                <p className="text-xs text-muted-foreground">Soil Moisture</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Threat History Trends */}
      <Card>
        <CardHeader>
          <CardTitle>Threat Detection Trends</CardTitle>
          <CardDescription>
            Historical threat patterns over the last 6 weeks
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={threatHistory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="pests" stroke="#EF4444" strokeWidth={2} name="Pests" />
              <Line type="monotone" dataKey="diseases" stroke="#F59E0B" strokeWidth={2} name="Diseases" />
              <Line type="monotone" dataKey="weather" stroke="#3B82F6" strokeWidth={2} name="Weather" />
              <Line type="monotone" dataKey="total" stroke="#6B7280" strokeWidth={3} strokeDasharray="5 5" name="Total" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Detection Methods */}
        <Card>
          <CardHeader>
            <CardTitle>Detection Methods</CardTitle>
            <CardDescription>
              AI-powered threat detection systems
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {detectionMethods.map((method, index) => (
                <div key={index} className="p-3 border rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium">{method.method}</h4>
                    <Badge variant="outline">{method.accuracy}% accurate</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-muted-foreground">Coverage: </span>
                      <span>{method.coverage}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Frequency: </span>
                      <span>{method.frequency}</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs font-medium mb-1">Detects:</p>
                    <div className="flex flex-wrap gap-1">
                      {method.detects.map((detect, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {detect}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Treatment Protocols */}
        <Card>
          <CardHeader>
            <CardTitle>Treatment Protocols</CardTitle>
            <CardDescription>
              AI-recommended treatment strategies
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {treatmentProtocols.map((protocol, index) => (
                <div key={index} className="p-3 border rounded-lg space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-sm">{protocol.threat}</h4>
                    <Badge variant="default">{protocol.effectiveness} effective</Badge>
                  </div>
                  
                  <div className="space-y-1 text-xs">
                    <p><span className="font-medium">Treatment:</span> {protocol.treatment}</p>
                    <p><span className="font-medium">Method:</span> {protocol.method}</p>
                  </div>
                  
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <span className="text-muted-foreground">Timeline: </span>
                      <span className="font-medium">{protocol.timeline}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Cost: </span>
                      <span className="font-medium text-green-600">{protocol.cost}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}