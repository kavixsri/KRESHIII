import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import { TrendingUp, TrendingDown, ArrowRight, Calendar } from "lucide-react";

export function ComparisonTools() {
  const yearOverYearData = [
    { month: "Jan", year2024: 45000, year2025: 52000, year2026: 58000 },
    { month: "Feb", year2024: 48000, year2025: 54000, year2026: 61000 },
    { month: "Mar", year2024: 52000, year2025: 58000, year2026: 65000 },
    { month: "Apr", year2024: 58000, year2025: 65000, year2026: 72000 },
    { month: "May", year2024: 62000, year2025: 70000, year2026: 78000 },
    { month: "Jun", year2024: 68000, year2025: 76000, year2026: 85000 },
    { month: "Jul", year2024: 72000, year2025: 81000, year2026: 90000 },
    { month: "Aug", year2024: 70000, year2025: 78000, year2026: 87000 },
    { month: "Sep", year2024: 65000, year2025: 73000, year2026: 82000 },
    { month: "Oct", year2024: 58000, year2025: 66000, year2026: 74000 },
    { month: "Nov", year2024: 52000, year2025: 60000, year2026: 68000 },
    { month: "Dec", year2024: 48000, year2025: 56000, year2026: 64000 }
  ];

  const fieldComparisonData = [
    { field: "Field A", soilHealth: 85, yield: 92, efficiency: 88, cost: 75 },
    { field: "Field B", soilHealth: 78, yield: 85, efficiency: 82, cost: 70 },
    { field: "Field C", soilHealth: 92, yield: 95, efficiency: 90, cost: 80 }
  ];

  const actualVsPredicted = [
    { crop: "Wheat", predicted: 4500, actual: 4650, variance: 3.3 },
    { crop: "Corn", predicted: 5200, actual: 4980, variance: -4.2 },
    { crop: "Soybean", predicted: 3800, actual: 3920, variance: 3.2 },
    { crop: "Rice", predicted: 6100, actual: 6250, variance: 2.5 }
  ];

  const radarData = [
    { metric: "Soil Health", fieldA: 85, fieldB: 78, fieldC: 92 },
    { metric: "Water Efficiency", fieldA: 88, fieldB: 82, fieldC: 90 },
    { metric: "Pest Resistance", fieldA: 75, fieldB: 80, fieldC: 85 },
    { metric: "Yield Performance", fieldA: 92, fieldB: 85, fieldC: 95 },
    { metric: "Cost Efficiency", fieldA: 78, fieldB: 88, fieldC: 80 }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Year-over-Year Analytics
          </CardTitle>
          <CardDescription>
            Compare performance across multiple years
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Summary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground">2024 Total Revenue</div>
                <div className="text-2xl font-bold">₹7,08,000</div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  Base year
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground">2025 Total Revenue</div>
                <div className="text-2xl font-bold">₹7,98,000</div>
                <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                  <TrendingUp className="h-4 w-4" />
                  +12.7% vs 2024
                </div>
              </div>
              <div className="p-4 border rounded-lg">
                <div className="text-sm text-muted-foreground">2026 Projected Revenue</div>
                <div className="text-2xl font-bold">₹8,94,000</div>
                <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                  <TrendingUp className="h-4 w-4" />
                  +12.0% vs 2025
                </div>
              </div>
            </div>

            {/* Chart */}
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={yearOverYearData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value: number) => `₹${value.toLocaleString('en-IN')}`}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="year2024" stroke="#94a3b8" strokeWidth={2} name="2024" />
                  <Line type="monotone" dataKey="year2025" stroke="#3b82f6" strokeWidth={2} name="2025" />
                  <Line type="monotone" dataKey="year2026" stroke="#10b981" strokeWidth={2} name="2026 (Projected)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Field Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Field-to-Field Comparison</CardTitle>
            <CardDescription>
              Performance metrics across all fields
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar name="Field A" dataKey="fieldA" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                  <Radar name="Field B" dataKey="fieldB" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.3} />
                  <Radar name="Field C" dataKey="fieldC" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Field Rankings */}
            <div className="mt-6 space-y-2">
              <h4 className="font-medium text-sm">Overall Performance Ranking</h4>
              {[
                { field: "Field C", score: 92, trend: "up" },
                { field: "Field A", score: 85, trend: "up" },
                { field: "Field B", score: 78, trend: "stable" }
              ].map((rank, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline">#{index + 1}</Badge>
                    <span className="font-medium">{rank.field}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold">{rank.score}%</span>
                    {rank.trend === "up" ? (
                      <TrendingUp className="h-4 w-4 text-green-500" />
                    ) : (
                      <ArrowRight className="h-4 w-4 text-gray-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actual vs Predicted */}
        <Card>
          <CardHeader>
            <CardTitle>Actual vs Predicted Yield</CardTitle>
            <CardDescription>
              AI prediction accuracy by crop type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={actualVsPredicted}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="crop" />
                  <YAxis />
                  <Tooltip 
                    formatter={(value: number) => `${value} kg/acre`}
                  />
                  <Legend />
                  <Bar dataKey="predicted" fill="#94a3b8" name="Predicted" />
                  <Bar dataKey="actual" fill="#10b981" name="Actual" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Accuracy Summary */}
            <div className="mt-6 space-y-2">
              <h4 className="font-medium text-sm">Prediction Accuracy</h4>
              {actualVsPredicted.map((crop, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{crop.crop}</span>
                    <Badge variant="outline">{crop.actual} kg/acre</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    {crop.variance >= 0 ? (
                      <>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-600 font-medium">+{crop.variance}%</span>
                      </>
                    ) : (
                      <>
                        <TrendingDown className="h-4 w-4 text-red-500" />
                        <span className="text-sm text-red-600 font-medium">{crop.variance}%</span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cost Analysis Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Analysis Comparison</CardTitle>
          <CardDescription>
            Operating costs breakdown by field
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                field: "Field A", 
                total: "₹2,45,000", 
                breakdown: [
                  { category: "Seeds", amount: "₹65,000" },
                  { category: "Fertilizers", amount: "₹85,000" },
                  { category: "Water", amount: "₹45,000" },
                  { category: "Labor", amount: "₹50,000" }
                ]
              },
              { 
                field: "Field B", 
                total: "₹2,28,000", 
                breakdown: [
                  { category: "Seeds", amount: "₹58,000" },
                  { category: "Fertilizers", amount: "₹78,000" },
                  { category: "Water", amount: "₹42,000" },
                  { category: "Labor", amount: "₹50,000" }
                ]
              },
              { 
                field: "Field C", 
                total: "₹2,62,000", 
                breakdown: [
                  { category: "Seeds", amount: "₹72,000" },
                  { category: "Fertilizers", amount: "₹90,000" },
                  { category: "Water", amount: "₹48,000" },
                  { category: "Labor", amount: "₹52,000" }
                ]
              }
            ].map((field, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold">{field.field}</h4>
                  <Badge variant="outline">Annual</Badge>
                </div>
                <div className="text-2xl font-bold text-green-600">{field.total}</div>
                <div className="space-y-2">
                  {field.breakdown.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.category}</span>
                      <span className="font-medium">{item.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
