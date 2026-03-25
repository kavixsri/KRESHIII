import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { TrendingUp, TrendingDown, Minus, AlertTriangle, CheckCircle } from "lucide-react";

export function NutrientAnalysis() {
  const nutrientTrends = [
    { month: 'Jan', nitrogen: 65, phosphorus: 45, potassium: 78, ph: 6.8 },
    { month: 'Feb', nitrogen: 62, phosphorus: 42, potassium: 75, ph: 6.7 },
    { month: 'Mar', nitrogen: 58, phosphorus: 38, potassium: 72, ph: 6.5 },
    { month: 'Apr', nitrogen: 55, phosphorus: 35, potassium: 68, ph: 6.4 },
    { month: 'May', nitrogen: 52, phosphorus: 32, potassium: 65, ph: 6.3 },
    { month: 'Jun', nitrogen: 48, phosphorus: 30, potassium: 62, ph: 6.2 },
  ];

  const currentNutrients = [
    { name: 'Nitrogen (N)', value: 48, optimal: '50-70', status: 'low', trend: 'down' },
    { name: 'Phosphorus (P)', value: 30, optimal: '35-50', status: 'low', trend: 'down' },
    { name: 'Potassium (K)', value: 62, optimal: '60-80', status: 'good', trend: 'stable' },
    { name: 'pH Level', value: 6.2, optimal: '6.0-7.0', status: 'good', trend: 'stable' },
    { name: 'Organic Matter', value: 3.2, optimal: '3.0-5.0', status: 'good', trend: 'up' },
    { name: 'Calcium (Ca)', value: 1200, optimal: '1000-1500', status: 'good', trend: 'stable' },
  ];

  const soilComposition = [
    { name: 'Sand', value: 45, color: '#F59E0B' },
    { name: 'Silt', value: 35, color: '#8B5CF6' },
    { name: 'Clay', value: 20, color: '#10B981' },
  ];

  const micronutrients = [
    { nutrient: 'Iron', current: 8.5, optimal: 10, max: 15 },
    { nutrient: 'Zinc', current: 2.8, optimal: 3.5, max: 5 },
    { nutrient: 'Manganese', current: 12, optimal: 15, max: 20 },
    { nutrient: 'Copper', current: 1.8, optimal: 2, max: 3 },
    { nutrient: 'Boron', current: 0.8, optimal: 1, max: 2 },
    { nutrient: 'Molybdenum', current: 0.15, optimal: 0.2, max: 0.5 },
  ];

  const radarData = [
    { subject: 'N', current: 48, optimal: 60 },
    { subject: 'P', current: 30, optimal: 42 },
    { subject: 'K', current: 62, optimal: 70 },
    { subject: 'pH', current: 62, optimal: 65 },
    { subject: 'OM', current: 64, optimal: 80 },
    { subject: 'Ca', current: 80, optimal: 85 },
  ];

  const getStatusIcon = (status: string, trend: string) => {
    if (status === 'low') return <AlertTriangle className="h-4 w-4 text-orange-500" />;
    if (status === 'high') return <AlertTriangle className="h-4 w-4 text-red-500" />;
    
    if (trend === 'up') return <TrendingUp className="h-4 w-4 text-green-500" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-500';
      case 'low': return 'bg-orange-500';
      case 'high': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {currentNutrients.slice(0, 3).map((nutrient) => (
          <Card key={nutrient.name}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{nutrient.name}</p>
                  <p className="text-2xl font-bold">{nutrient.value}{nutrient.name.includes('pH') ? '' : '%'}</p>
                  <p className="text-xs text-muted-foreground">Optimal: {nutrient.optimal}</p>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(nutrient.status, nutrient.trend)}
                  <div className={`h-3 w-3 rounded-full ${getStatusColor(nutrient.status)}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Nutrient Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Nutrient Trends (6 Months)</CardTitle>
            <CardDescription>
              Historical nutrient levels based on spectral analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={nutrientTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="nitrogen" stroke="#EF4444" strokeWidth={2} name="Nitrogen" />
                <Line type="monotone" dataKey="phosphorus" stroke="#3B82F6" strokeWidth={2} name="Phosphorus" />
                <Line type="monotone" dataKey="potassium" stroke="#10B981" strokeWidth={2} name="Potassium" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Soil Composition */}
        <Card>
          <CardHeader>
            <CardTitle>Soil Composition</CardTitle>
            <CardDescription>
              Physical soil structure analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={soilComposition}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {soilComposition.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Micronutrient Status */}
        <Card>
          <CardHeader>
            <CardTitle>Micronutrient Analysis</CardTitle>
            <CardDescription>
              Essential trace elements status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {micronutrients.map((micro) => (
                <div key={micro.nutrient} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{micro.nutrient}</span>
                    <span>{micro.current} / {micro.optimal} ppm</span>
                  </div>
                  <Progress 
                    value={(micro.current / micro.max) * 100} 
                    className="h-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0</span>
                    <span className="text-green-600">Optimal: {micro.optimal}</span>
                    <span>{micro.max} ppm</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Nutrient Balance Radar */}
        <Card>
          <CardHeader>
            <CardTitle>Nutrient Balance Overview</CardTitle>
            <CardDescription>
              Current vs optimal nutrient levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Current" dataKey="current" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} />
                <Radar name="Optimal" dataKey="optimal" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Nutrient Status */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Nutrient Status</CardTitle>
          <CardDescription>
            Complete analysis of all measured nutrients
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentNutrients.map((nutrient) => (
              <div key={nutrient.name} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{nutrient.name}</h4>
                  {getStatusIcon(nutrient.status, nutrient.trend)}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Current:</span>
                    <span className="font-medium">{nutrient.value}{nutrient.name.includes('pH') ? '' : typeof nutrient.value === 'number' && nutrient.value > 100 ? ' ppm' : '%'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Optimal:</span>
                    <span className="text-sm">{nutrient.optimal}</span>
                  </div>
                  <Badge variant={nutrient.status === 'good' ? 'default' : 'destructive'} className="w-full justify-center mt-2">
                    {nutrient.status === 'good' ? 'Optimal' : nutrient.status === 'low' ? 'Below Optimal' : 'Above Optimal'}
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