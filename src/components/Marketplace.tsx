import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ShoppingCart, Package, TrendingUp, Users, Star, Search } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Product {
  id: number;
  name: string;
  type: string;
  price: number;
  unit: string;
  stock: number;
  rating: number;
  sales: number;
  status: string;
}

export function Marketplace() {
  const [searchTerm, setSearchTerm] = useState("");

  const products: Product[] = [
    { id: 1, name: "Premium Organic Compost", type: "compost", price: 450, unit: "kg", stock: 2400, rating: 4.8, sales: 156, status: "available" },
    { id: 2, name: "Enriched Humus Mix", type: "humus", price: 620, unit: "kg", stock: 1800, rating: 4.9, sales: 142, status: "available" },
    { id: 3, name: "Wheat Straw Compost", type: "compost", price: 380, unit: "kg", stock: 3200, rating: 4.6, sales: 189, status: "available" },
    { id: 4, name: "Rice Husk Biochar", type: "biochar", price: 750, unit: "kg", stock: 950, rating: 4.7, sales: 98, status: "limited" },
    { id: 5, name: "Corn Residue Mulch", type: "mulch", price: 320, unit: "kg", stock: 0, rating: 4.5, sales: 201, status: "sold-out" },
    { id: 6, name: "Specialty Garden Humus", type: "humus", price: 890, unit: "kg", stock: 1200, rating: 5.0, sales: 76, status: "available" }
  ];

  const buyers = [
    { name: "Green Artisan Co.", type: "Artisan", orders: 24, total: "₹4,56,000", rating: 5.0 },
    { name: "BioPack Industries", type: "Factory", orders: 18, total: "₹8,92,000", rating: 4.9 },
    { name: "Urban Farming Supplies", type: "Retailer", orders: 32, total: "₹3,28,000", rating: 4.8 },
    { name: "Eco Materials Ltd.", type: "Factory", orders: 15, total: "₹12,45,000", rating: 4.7 }
  ];

  const recentOrders = [
    { id: "ORD-2456", buyer: "Green Artisan Co.", product: "Enriched Humus Mix", quantity: 500, amount: "₹3,10,000", status: "delivered", date: "2 days ago" },
    { id: "ORD-2455", buyer: "BioPack Industries", product: "Rice Husk Biochar", quantity: 800, amount: "₹6,00,000", status: "in-transit", date: "4 days ago" },
    { id: "ORD-2454", buyer: "Urban Farming Supplies", product: "Premium Organic Compost", quantity: 1200, amount: "₹5,40,000", status: "delivered", date: "1 week ago" },
    { id: "ORD-2453", buyer: "Eco Materials Ltd.", product: "Specialty Garden Humus", quantity: 600, amount: "₹5,34,000", status: "processing", date: "1 week ago" }
  ];

  const monthlyStats = {
    totalRevenue: 2868000,
    totalOrders: 89,
    avgOrderValue: 32225,
    topProduct: "Wheat Straw Compost"
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available": return "default";
      case "limited": return "outline";
      case "sold-out": return "destructive";
      default: return "secondary";
    }
  };

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "default";
      case "in-transit": return "outline";
      case "processing": return "secondary";
      default: return "outline";
    }
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Monthly Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Monthly Revenue</p>
                <p className="text-2xl font-bold">₹{monthlyStats.totalRevenue.toLocaleString('en-IN')}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">{monthlyStats.totalOrders}</p>
              </div>
              <ShoppingCart className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Order Value</p>
                <p className="text-2xl font-bold">₹{monthlyStats.avgOrderValue.toLocaleString('en-IN')}</p>
              </div>
              <Package className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Top Product</p>
                <p className="text-lg font-bold">{monthlyStats.topProduct}</p>
              </div>
              <Star className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Product Catalog */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Product Catalog
              </CardTitle>
              <CardDescription>
                Available waste management products for sale
              </CardDescription>
            </div>
            <Button>
              <Package className="h-4 w-4 mr-2" />
              Add New Product
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <div className="h-32 bg-gradient-to-br from-green-600 to-green-800 flex items-center justify-center">
                  <Package className="h-12 w-12 text-white" />
                </div>
                <CardContent className="p-4 space-y-3">
                  <div>
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-bold">{product.name}</h3>
                      <Badge variant={getStatusColor(product.status)}>
                        {product.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{product.rating}</span>
                      <span>•</span>
                      <span>{product.sales} sales</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Price:</span>
                      <span className="font-bold text-green-600">₹{product.price}/{product.unit}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Stock:</span>
                      <span className="font-medium">{product.stock} {product.unit}</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1" size="sm" disabled={product.status === "sold-out"}>
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      {product.status === "sold-out" ? "Out of Stock" : "View Details"}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Buyer Network */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Buyer Network
            </CardTitle>
            <CardDescription>
              Regular buyers and partners
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {buyers.map((buyer, index) => (
                <div key={index} className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold">{buyer.name}</h4>
                      <Badge variant="outline" className="mt-1">{buyer.type}</Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-bold">{buyer.rating}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Total Orders</div>
                      <div className="font-bold">{buyer.orders}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Total Value</div>
                      <div className="font-bold text-green-600">{buyer.total}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Recent Orders
            </CardTitle>
            <CardDescription>
              Latest marketplace transactions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="p-4 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold">{order.id}</span>
                    <Badge variant={getOrderStatusColor(order.status)}>
                      {order.status}
                    </Badge>
                  </div>
                  <div>
                    <div className="font-medium">{order.buyer}</div>
                    <div className="text-sm text-muted-foreground">{order.product}</div>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{order.quantity} kg</span>
                    <span className="font-bold text-green-600">{order.amount}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{order.date}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
