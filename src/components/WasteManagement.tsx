import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from "recharts";
import { Recycle, TrendingUp, Package, DollarSign, Truck, Factory, Users, Leaf } from "lucide-react";

export function WasteManagement() {
  const wasteInventory = [
    {
      type: "Corn Stalks & Husks",
      quantity: 45.2,
      unit: "tons",
      status: "processing",
      compostProgress: 65,
      estimatedCompletion: "2025-02-15",
      marketValue: "₹1,05,000",
      potentialBuyers: 8
    },
    {
      type: "Soybean Residue",
      quantity: 28.7,
      unit: "tons", 
      status: "composting",
      compostProgress: 85,
      estimatedCompletion: "2025-01-28",
      marketValue: "₹77,280",
      potentialBuyers: 12
    },
    {
      type: "Wheat Straw",
      quantity: 32.1,
      unit: "tons",
      status: "ready",
      compostProgress: 100,
      estimatedCompletion: "Ready for sale",
      marketValue: "₹99,120",
      potentialBuyers: 15
    },
    {
      type: "Mixed Organic Matter",
      quantity: 18.5,
      unit: "tons",
      status: "processing",
      compostProgress: 35,
      estimatedCompletion: "2025-03-10",
      marketValue: "₹54,600",
      potentialBuyers: 6
    }
  ];

  const buyerCategories = [
    {
      category: "Artisan Crafters",
      buyers: 25,
      averageOrder: "₹37,800",
      totalRevenue: "₹9,45,000",
      growthRate: 15,
      products: ["Decorative items", "Natural crafts", "Organic sculptures"]
    },
    {
      category: "Manufacturing Facilities", 
      buyers: 8,
      averageOrder: "₹2,35,200",
      totalRevenue: "₹18,81,600",
      growthRate: 8,
      products: ["Biocomposite materials", "Packaging materials", "Building materials"]
    },
    {
      category: "Garden Centers",
      buyers: 18,
      averageOrder: "₹65,520",
      totalRevenue: "₹11,79,360",
      growthRate: 22,
      products: ["Premium compost", "Soil amendments", "Organic fertilizers"]
    },
    {
      category: "Local Farms",
      buyers: 12,
      averageOrder: "₹26,880",
      totalRevenue: "₹3,22,560",
      growthRate: 5,
      products: ["Soil conditioner", "Mulch", "Organic matter"]
    }
  ];

  const monthlyProduction = [
    { month: "Jul", produced: 85, sold: 78, revenue: 268800 },
    { month: "Aug", produced: 92, sold: 85, revenue: 294000 },
    { month: "Sep", produced: 110, sold: 98, revenue: 344400 },
    { month: "Oct", produced: 125, sold: 115, revenue: 403200 },
    { month: "Nov", produced: 98, sold: 92, revenue: 327600 },
    { month: "Dec", produced: 88, sold: 82, revenue: 285600 },
    { month: "Jan", produced: 95, sold: 88, revenue: 306600 }
  ];

  const revenueBreakdown = [
    { name: "Premium Compost", value: 2394000, color: "#10B981" },
    { name: "Raw Materials", value: 1528800, color: "#3B82F6" },
    { name: "Processed Humus", value: 1327200, color: "#F59E0B" },
    { name: "Specialty Products", value: 1016400, color: "#EF4444" }
  ];

  const qualityMetrics = [
    { parameter: "Nitrogen Content", current: 2.8, optimal: "2.5-3.5", status: "optimal" },
    { parameter: "Phosphorus Content", current: 1.2, optimal: "0.8-1.5", status: "optimal" },
    { parameter: "Potassium Content", current: 1.8, optimal: "1.5-2.0", status: "optimal" },
    { parameter: "pH Level", current: 6.8, optimal: "6.5-7.0", status: "optimal" },
    { parameter: "Moisture Content", current: 35, optimal: "30-40", status: "optimal" },
    { parameter: "C/N Ratio", current: 25, optimal: "20-30", status: "optimal" }
  ];

  const upcomingDeliveries = [
    {
      id: "DEL-001",
      buyer: "GreenCraft Artisans",
      product: "Premium Compost",
      quantity: "2.5 tons",
      value: "₹71,400",
      delivery: "2025-01-18",
      status: "confirmed"
    },
    {
      id: "DEL-002",
      buyer: "EcoManufacturing Inc.",
      product: "Raw Organic Matter",
      quantity: "8.0 tons", 
      value: "₹2,68,800",
      delivery: "2025-01-20",
      status: "confirmed"
    },
    {
      id: "DEL-003",
      buyer: "Sunrise Garden Center",
      product: "Specialty Humus",
      quantity: "4.2 tons",
      value: "₹1,41,120",
      delivery: "2025-01-22",
      status: "pending"
    },
    {
      id: "DEL-004",
      buyer: "LocalFarm Cooperative",
      product: "Soil Amendment",
      quantity: "6.5 tons",
      value: "₹1,09,200",
      delivery: "2025-01-25",
      status: "scheduled"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "ready": return "bg-green-500";
      case "composting": return "bg-blue-500";
      case "processing": return "bg-yellow-500";
      case "confirmed": return "default";
      case "pending": return "secondary";
      case "scheduled": return "outline";
      default: return "bg-gray-500";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ready": return "default";
      case "composting": return "secondary";
      case "processing": return "outline";
      case "optimal": return "default";
      default: return "outline";
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Inventory</p>
                <p className="text-2xl font-bold">124.5</p>
                <p className="text-xs text-muted-foreground">tons</p>
              </div>
              <Package className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold">₹3.06L</p>
                <p className="text-xs text-green-600">+8.2% vs last month</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Buyers</p>
                <p className="text-2xl font-bold">63</p>
                <p className="text-xs text-green-600">+12 new this month</p>
              </div>
              <Users className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Waste Converted</p>
                <p className="text-2xl font-bold">94%</p>
                <p className="text-xs text-muted-foreground">of total farm waste</p>
              </div>
              <Recycle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Waste Inventory */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Recycle className="h-5 w-5" />
              Waste Processing Inventory
            </CardTitle>
            <CardDescription>
              Current waste materials in various processing stages
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {wasteInventory.map((waste, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`h-3 w-3 rounded-full ${getStatusColor(waste.status)}`} />
                      <h4 className="font-medium">{waste.type}</h4>
                      <Badge variant={getStatusBadge(waste.status)}>
                        {waste.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">{waste.quantity} {waste.unit}</p>
                      <p className="text-sm text-green-600">{waste.marketValue}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Composting Progress</span>
                      <span>{waste.compostProgress}%</span>
                    </div>
                    <Progress value={waste.compostProgress} className="w-full" />
                  </div>
                  
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">
                      {waste.compostProgress === 100 ? waste.estimatedCompletion : `ETA: ${waste.estimatedCompletion}`}
                    </span>
                    <div className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      <span>{waste.potentialBuyers} buyers interested</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Buyer Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Factory className="h-5 w-5" />
              Buyer Categories
            </CardTitle>
            <CardDescription>
              Market segments and revenue breakdown
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {buyerCategories.map((category, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{category.category}</h4>
                    <Badge variant="outline">{category.buyers} buyers</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Avg Order: </span>
                      <span className="font-medium">{category.averageOrder}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Total Revenue: </span>
                      <span className="font-medium text-green-600">{category.totalRevenue}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-sm">
                      <TrendingUp className="h-3 w-3 text-green-500" />
                      <span className="text-green-600">+{category.growthRate}% growth</span>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                  
                  <div className="pt-2 border-t">
                    <p className="text-xs font-medium mb-1">Popular Products:</p>
                    <div className="flex flex-wrap gap-1">
                      {category.products.map((product, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Production & Revenue Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Production */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Production & Sales</CardTitle>
            <CardDescription>
              Waste processing and sales performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyProduction}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="produced" fill="#E5E7EB" name="Produced (tons)" />
                <Bar dataKey="sold" fill="#10B981" name="Sold (tons)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Breakdown</CardTitle>
            <CardDescription>
              Revenue by product category
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={revenueBreakdown}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ₹${(value/100000).toFixed(1)}L`}
                >
                  {revenueBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quality Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5" />
            Quality Control Metrics
          </CardTitle>
          <CardDescription>
            Humus and compost quality analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {qualityMetrics.map((metric, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{metric.parameter}</h4>
                  <Badge variant={getStatusBadge(metric.status)}>
                    {metric.status.toUpperCase()}
                  </Badge>
                </div>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Current:</span>
                    <span className="font-medium">{metric.current}{metric.parameter.includes('Moisture') ? '%' : ''}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Optimal:</span>
                    <span className="text-sm">{metric.optimal}</span>
                  </div>
                </div>
                
                <div className="pt-2">
                  <div className="h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-green-500 rounded-full w-4/5"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Deliveries */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Truck className="h-5 w-5" />
            Upcoming Deliveries
          </CardTitle>
          <CardDescription>
            Scheduled deliveries to buyers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingDeliveries.map((delivery) => (
              <div key={delivery.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium">{delivery.buyer}</h4>
                    <Badge variant={delivery.status === 'confirmed' ? 'default' : delivery.status === 'pending' ? 'secondary' : 'outline'}>
                      {delivery.status.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{delivery.product} • {delivery.quantity}</p>
                  <p className="text-xs text-muted-foreground">Delivery: {delivery.delivery}</p>
                </div>
                
                <div className="text-right space-y-1">
                  <p className="font-medium text-green-600">{delivery.value}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Track
                    </Button>
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}