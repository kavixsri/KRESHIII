import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Calendar, Leaf, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";

export function CropPlanning() {
  const fiveYearPlan = [
    {
      year: 2025,
      season: "Spring-Summer",
      crop: "Corn",
      purpose: "Nitrogen depleting, high yield",
      nutrients: { absorbs: ["N", "P", "K"], replenishes: [] },
      expectedYield: "180 bushels/acre",
      status: "current",
      soilImpact: "depletes nitrogen, improves organic matter"
    },
    {
      year: 2025,
      season: "Fall-Winter",
      crop: "Winter Wheat",
      purpose: "Cover crop, soil protection",
      nutrients: { absorbs: ["N", "P"], replenishes: ["organic matter"] },
      expectedYield: "65 bushels/acre",
      status: "planned",
      soilImpact: "maintains soil structure"
    },
    {
      year: 2026,
      season: "Spring-Summer",
      crop: "Soybeans",
      purpose: "Nitrogen fixation, protein crop",
      nutrients: { absorbs: ["P", "K"], replenishes: ["N"] },
      expectedYield: "55 bushels/acre",
      status: "planned",
      soilImpact: "fixes atmospheric nitrogen"
    },
    {
      year: 2026,
      season: "Fall-Winter",
      crop: "Cover Crop Mix",
      purpose: "Soil regeneration, erosion control",
      nutrients: { absorbs: [], replenishes: ["N", "organic matter"] },
      expectedYield: "Biomass only",
      status: "planned",
      soilImpact: "significantly improves soil health"
    },
    {
      year: 2027,
      season: "Spring-Summer",
      crop: "Cotton",
      purpose: "Cash crop, moderate nutrient use",
      nutrients: { absorbs: ["N", "P", "K"], replenishes: [] },
      expectedYield: "1.2 bales/acre",
      status: "planned",
      soilImpact: "moderate nutrient depletion"
    },
    {
      year: 2028,
      season: "Spring-Summer",
      crop: "Sunflower",
      purpose: "Deep root soil improvement",
      nutrients: { absorbs: ["P", "K"], replenishes: ["soil structure"] },
      expectedYield: "2,800 lbs/acre",
      status: "planned",
      soilImpact: "improves deep soil layers"
    },
    {
      year: 2029,
      season: "Spring-Summer",
      crop: "Corn",
      purpose: "Return to high-yield cereal",
      nutrients: { absorbs: ["N", "P", "K"], replenishes: [] },
      expectedYield: "200 bushels/acre",
      status: "planned",
      soilImpact: "benefits from 5-year rotation"
    }
  ];

  const aiRecommendations = [
    {
      priority: "high",
      category: "Immediate Action",
      title: "Nitrogen Supplementation Required",
      description: "Current nitrogen levels (48%) are below optimal. Recommend nitrogen-rich fertilizer application before spring planting.",
      impact: "15-20% yield increase expected",
      timeline: "Next 2 weeks"
    },
    {
      priority: "medium",
      category: "Season Planning",
      title: "Optimize Soybean Variety Selection",
      description: "Based on soil analysis, recommend high-nodulating soybean varieties for maximum nitrogen fixation in Year 2.",
      impact: "Enhanced soil nitrogen for subsequent crops",
      timeline: "2026 planning phase"
    },
    {
      priority: "medium",
      category: "Long-term Strategy",
      title: "Cover Crop Diversity",
      description: "Include legume-grass mix in cover crops to balance nitrogen fixation with carbon sequestration.",
      impact: "Improved soil structure and fertility",
      timeline: "2026-2029"
    },
    {
      priority: "low",
      category: "Monitoring",
      title: "pH Buffer Management",
      description: "Monitor pH trends closely. Current level (6.2) is optimal but showing slight decline.",
      impact: "Maintain nutrient availability",
      timeline: "Ongoing"
    }
  ];

  const cropDatabase = [
    {
      name: "Corn",
      type: "Cereal Grain",
      season: "Spring-Summer",
      duration: "120-140 days",
      nutrients: { high: ["N"], medium: ["P", "K"], low: ["Ca"] },
      soilPreference: "Well-drained, pH 6.0-6.8",
      benefits: "High yield, good market value",
      drawbacks: "Heavy nitrogen consumer"
    },
    {
      name: "Soybeans",
      type: "Legume",
      season: "Spring-Summer",
      duration: "90-150 days",
      nutrients: { high: [], medium: ["P", "K"], low: ["N"] },
      soilPreference: "Well-drained, pH 6.0-7.0",
      benefits: "Nitrogen fixation, protein crop",
      drawbacks: "Lower monetary yield per acre"
    },
    {
      name: "Winter Wheat",
      type: "Cereal Grain",
      season: "Fall-Spring",
      duration: "240 days",
      nutrients: { high: ["N"], medium: ["P"], low: ["K"] },
      soilPreference: "Well-drained, pH 6.0-7.0",
      benefits: "Soil protection, early harvest",
      drawbacks: "Vulnerable to harsh winters"
    }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "destructive";
      case "medium": return "default";
      case "low": return "secondary";
      default: return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "current": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "planned": return <Calendar className="h-4 w-4 text-blue-500" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* AI Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            AI-Driven Recommendations
          </CardTitle>
          <CardDescription>
            Intelligent suggestions based on current soil analysis and historical data
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiRecommendations.map((rec, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant={getPriorityColor(rec.priority)}>
                    {rec.priority.toUpperCase()} PRIORITY
                  </Badge>
                  <span className="text-xs text-muted-foreground">{rec.category}</span>
                </div>
                <h4 className="font-medium">{rec.title}</h4>
                <p className="text-sm text-muted-foreground">{rec.description}</p>
                <div className="flex justify-between text-xs">
                  <span className="text-green-600">{rec.impact}</span>
                  <span className="text-blue-600">{rec.timeline}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 5-Year Rotation Plan */}
      <Card>
        <CardHeader>
          <CardTitle>5-Year Crop Rotation Plan</CardTitle>
          <CardDescription>
            AI-optimized rotation for nutrient balance and soil health
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {fiveYearPlan.map((plan, index) => (
              <div key={index} className={`p-4 border rounded-lg ${plan.status === 'current' ? 'bg-green-50 border-green-200' : ''}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(plan.status)}
                    <h4 className="font-medium">{plan.year} - {plan.season}</h4>
                    <Badge variant="outline">{plan.crop}</Badge>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{plan.expectedYield}</p>
                    <p className="text-xs text-muted-foreground">Expected yield</p>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">{plan.purpose}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-red-600 mb-1">Absorbs:</p>
                    <div className="flex gap-1 flex-wrap">
                      {plan.nutrients.absorbs.map((nutrient) => (
                        <Badge key={nutrient} variant="destructive" className="text-xs">
                          {nutrient}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-green-600 mb-1">Replenishes:</p>
                    <div className="flex gap-1 flex-wrap">
                      {plan.nutrients.replenishes.map((nutrient) => (
                        <Badge key={nutrient} variant="default" className="text-xs bg-green-500">
                          {nutrient}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="font-medium mb-1">Soil Impact:</p>
                    <p className="text-xs text-muted-foreground">{plan.soilImpact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Crop Database */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5" />
            Crop Database & Characteristics
          </CardTitle>
          <CardDescription>
            Detailed information about crops in rotation plan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cropDatabase.map((crop, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">{crop.name}</h4>
                  <Badge variant="outline">{crop.type}</Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Season:</span>
                    <span>{crop.season}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span>{crop.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Soil pH:</span>
                    <span>{crop.soilPreference.split(', ')[1]}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-medium text-green-600 mb-1">Benefits:</p>
                    <p className="text-xs text-muted-foreground">{crop.benefits}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-orange-600 mb-1">Considerations:</p>
                    <p className="text-xs text-muted-foreground">{crop.drawbacks}</p>
                  </div>
                </div>

                <div className="pt-2 border-t">
                  <p className="text-xs font-medium mb-2">Nutrient Requirements:</p>
                  <div className="flex gap-1 flex-wrap">
                    {crop.nutrients.high.map((n) => (
                      <Badge key={n} variant="destructive" className="text-xs">High {n}</Badge>
                    ))}
                    {crop.nutrients.medium.map((n) => (
                      <Badge key={n} variant="default" className="text-xs">Med {n}</Badge>
                    ))}
                    {crop.nutrients.low.map((n) => (
                      <Badge key={n} variant="secondary" className="text-xs">Low {n}</Badge>
                    ))}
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