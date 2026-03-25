import { useState, useMemo, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calculator, TrendingUp, DollarSign, PieChart } from "lucide-react";

// Version marker to force cache refresh: v2.0.0
export function CostCalculator() {
  const [initialInvestment, setInitialInvestment] = useState(2500000);
  const [annualRevenue, setAnnualRevenue] = useState(900000);
  const [annualCosts, setAnnualCosts] = useState(350000);

  const calculateROI = () => {
    const annualProfit = annualRevenue - annualCosts;
    const roi = ((annualProfit / initialInvestment) * 100).toFixed(2);
    return roi;
  };

  const calculateBreakEven = () => {
    const annualProfit = annualRevenue - annualCosts;
    if (annualProfit <= 0) return "N/A";
    const years = (initialInvestment / annualProfit).toFixed(1);
    return `${years} years`;
  };

  const projectionData = useMemo(() => {
    const annualProfit = annualRevenue - annualCosts;
    const data = [];
    let cumulative = -initialInvestment;
    
    for (let year = 0; year <= 10; year++) {
      cumulative += year > 0 ? annualProfit : 0;
      data.push({
        year: year === 0 ? "Start" : `Year ${year}`,
        yearNum: year,
        value: cumulative
      });
    }
    return data;
  }, [initialInvestment, annualRevenue, annualCosts]);

  const costBreakdown = [
    { category: "Equipment", amount: 1200000, percentage: 48 },
    { category: "Drones & Sensors", amount: 800000, percentage: 32 },
    { category: "Software & AI", amount: 300000, percentage: 12 },
    { category: "Installation", amount: 200000, percentage: 8 }
  ];

  const revenueStreams = [
    { source: "Crop Sales", annual: 650000, percentage: 72 },
    { source: "Premium Compost", annual: 150000, percentage: 17 },
    { source: "Consulting Services", annual: 100000, percentage: 11 }
  ];

  const operatingCosts = [
    { item: "Seeds & Fertilizers", monthly: 18000, annual: 216000 },
    { item: "Water & Utilities", monthly: 8000, annual: 96000 },
    { item: "Maintenance", monthly: 5000, annual: 60000 },
    { item: "Labor", monthly: 12000, annual: 144000 },
    { item: "Insurance", monthly: 3000, annual: 36000 }
  ];

  const roi = calculateROI();
  const breakEven = calculateBreakEven();

  // Generate unique key based on all inputs to force re-render
  const componentKey = `${initialInvestment}-${annualRevenue}-${annualCosts}`;

  // Custom SVG Chart Component
  const CustomLineChart = () => {
    const width = 800;
    const height = 320;
    const padding = { top: 20, right: 30, bottom: 40, left: 80 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    const values = projectionData.map(d => d.value);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const valueRange = maxValue - minValue;

    const points = projectionData.map((d, i) => {
      const x = padding.left + (i / (projectionData.length - 1)) * chartWidth;
      const y = padding.top + chartHeight - ((d.value - minValue) / valueRange) * chartHeight;
      return { x, y, ...d };
    });

    const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

    const yTicks = 5;
    const yTickValues = Array.from({ length: yTicks }, (_, i) => 
      minValue + (valueRange / (yTicks - 1)) * i
    );

    return (
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
        {/* Y-axis grid lines */}
        {yTickValues.map((tickValue, i) => {
          const y = padding.top + chartHeight - ((tickValue - minValue) / valueRange) * chartHeight;
          return (
            <g key={`ytick-${i}`}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
              <text
                x={padding.left - 10}
                y={y + 4}
                textAnchor="end"
                fontSize="12"
                fill="#666"
              >
                ₹{(tickValue / 1000).toFixed(0)}k
              </text>
            </g>
          );
        })}

        {/* X-axis labels */}
        {points.map((p, i) => (
          <text
            key={`xlabel-${i}`}
            x={p.x}
            y={height - padding.bottom + 20}
            textAnchor="middle"
            fontSize="11"
            fill="#666"
          >
            {i === 0 ? 'Start' : `Y${i}`}
          </text>
        ))}

        {/* Line path */}
        <path
          d={pathD}
          fill="none"
          stroke="#10b981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data points */}
        {points.map((p, i) => (
          <circle
            key={`point-${i}`}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="#10b981"
            stroke="white"
            strokeWidth="2"
          />
        ))}
      </svg>
    );
  };

  return (
    <div className="space-y-6">
      {/* Calculator Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            ROI Calculator
          </CardTitle>
          <CardDescription>
            Calculate return on investment and break-even timeline
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Label htmlFor="initial">Initial Investment</Label>
              <Input
                id="initial"
                type="number"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(Number(e.target.value))}
                placeholder="₹"
              />
              <p className="text-sm text-muted-foreground">
                ₹{initialInvestment.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="revenue">Annual Revenue</Label>
              <Input
                id="revenue"
                type="number"
                value={annualRevenue}
                onChange={(e) => setAnnualRevenue(Number(e.target.value))}
                placeholder="₹"
              />
              <p className="text-sm text-muted-foreground">
                ₹{annualRevenue.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="costs">Annual Operating Costs</Label>
              <Input
                id="costs"
                type="number"
                value={annualCosts}
                onChange={(e) => setAnnualCosts(Number(e.target.value))}
                placeholder="₹"
              />
              <p className="text-sm text-muted-foreground">
                ₹{annualCosts.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Results */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="p-4 border rounded-lg bg-green-50">
              <div className="text-sm text-muted-foreground mb-1">Annual ROI</div>
              <div className="text-3xl font-bold text-green-600">{roi}%</div>
              <div className="text-xs text-muted-foreground mt-1">
                Return on Investment
              </div>
            </div>
            <div className="p-4 border rounded-lg bg-blue-50">
              <div className="text-sm text-muted-foreground mb-1">Break-Even Point</div>
              <div className="text-3xl font-bold text-blue-600">{breakEven}</div>
              <div className="text-xs text-muted-foreground mt-1">
                Time to recover investment
              </div>
            </div>
            <div className="p-4 border rounded-lg bg-purple-50">
              <div className="text-sm text-muted-foreground mb-1">Annual Profit</div>
              <div className="text-3xl font-bold text-purple-600">
                ₹{(annualRevenue - annualCosts).toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                Net profit per year
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Projection Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            10-Year Financial Projection
          </CardTitle>
          <CardDescription>
            Cumulative returns over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div key={componentKey} className="h-80 flex items-center justify-center">
            <CustomLineChart />
          </div>

          <div className="mt-4 p-4 bg-muted rounded-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-sm text-muted-foreground">Year 1</div>
                <div className="text-lg font-bold">
                  ₹{projectionData[1]?.value.toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Year 3</div>
                <div className="text-lg font-bold">
                  ₹{projectionData[3]?.value.toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Year 5</div>
                <div className="text-lg font-bold text-green-600">
                  ₹{projectionData[5]?.value.toLocaleString('en-IN')}
                </div>
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Year 10</div>
                <div className="text-lg font-bold text-green-600">
                  ₹{projectionData[10]?.value.toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Initial Investment Breakdown
            </CardTitle>
            <CardDescription>
              One-time setup and equipment costs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {costBreakdown.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{item.category}</span>
                    <span className="font-bold">₹{item.amount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {item.percentage}%
                    </span>
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t">
                <div className="flex justify-between">
                  <span className="font-bold">Total Investment</span>
                  <span className="font-bold text-lg">
                    ₹{costBreakdown.reduce((sum, item) => sum + item.amount, 0).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Revenue Streams */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Annual Revenue Streams
            </CardTitle>
            <CardDescription>
              Multiple income sources
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {revenueStreams.map((stream, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{stream.source}</span>
                    <span className="font-bold">₹{stream.annual.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-green-600 h-3 rounded-full"
                        style={{ width: `${stream.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-muted-foreground w-12 text-right">
                      {stream.percentage}%
                    </span>
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t">
                <div className="flex justify-between">
                  <span className="font-bold">Total Revenue</span>
                  <span className="font-bold text-lg text-green-600">
                    ₹{revenueStreams.reduce((sum, item) => sum + item.annual, 0).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Operating Costs */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Operating Costs</CardTitle>
          <CardDescription>
            Recurring expenses breakdown
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {operatingCosts.map((cost, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <span className="font-medium">{cost.item}</span>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="font-bold">₹{cost.monthly.toLocaleString('en-IN')}/mo</div>
                    <div className="text-xs text-muted-foreground">
                      ₹{cost.annual.toLocaleString('en-IN')}/year
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg font-bold">
              <span>Total Operating Costs</span>
              <div className="text-right">
                <div>₹{operatingCosts.reduce((sum, c) => sum + c.monthly, 0).toLocaleString('en-IN')}/mo</div>
                <div className="text-sm">
                  ₹{operatingCosts.reduce((sum, c) => sum + c.annual, 0).toLocaleString('en-IN')}/year
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}