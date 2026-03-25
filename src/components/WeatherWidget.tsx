import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Cloud, CloudRain, Sun, Wind, Droplets, Thermometer, AlertTriangle } from "lucide-react";

export function WeatherWidget() {
  const currentWeather = {
    temp: 28,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    rainfall: 0,
    uvIndex: 7
  };

  const forecast = [
    { day: "Today", icon: "partly-cloudy", high: 30, low: 22, rain: 10 },
    { day: "Tomorrow", icon: "sunny", high: 32, low: 24, rain: 5 },
    { day: "Wed", icon: "rain", high: 27, low: 20, rain: 80 },
    { day: "Thu", icon: "rain", high: 25, low: 19, rain: 75 },
    { day: "Fri", icon: "partly-cloudy", high: 28, low: 21, rain: 30 },
    { day: "Sat", icon: "sunny", high: 31, low: 23, rain: 15 },
    { day: "Sun", icon: "sunny", high: 33, low: 25, rain: 10 }
  ];

  const alerts = [
    { severity: "warning", message: "Heavy rainfall expected Wednesday - Thursday", impact: "Delay drone operations" },
    { severity: "info", message: "Optimal planting conditions this weekend", impact: "Schedule soybean planting" }
  ];

  const getWeatherIcon = (icon: string) => {
    switch (icon) {
      case "sunny": return <Sun className="h-8 w-8 text-yellow-500" />;
      case "rain": return <CloudRain className="h-8 w-8 text-blue-500" />;
      case "partly-cloudy": return <Cloud className="h-8 w-8 text-gray-500" />;
      default: return <Cloud className="h-8 w-8" />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Current Weather */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-5 w-5" />
            Current Weather Conditions
          </CardTitle>
          <CardDescription>Live weather data for your location</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Main Weather */}
            <div className="flex items-center gap-4">
              <Cloud className="h-16 w-16 text-gray-400" />
              <div>
                <div className="text-4xl font-bold">{currentWeather.temp}°C</div>
                <div className="text-lg text-muted-foreground">{currentWeather.condition}</div>
              </div>
            </div>

            {/* Weather Details */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Droplets className="h-4 w-4" />
                  <span>Humidity</span>
                </div>
                <div className="text-xl font-bold">{currentWeather.humidity}%</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Wind className="h-4 w-4" />
                  <span>Wind Speed</span>
                </div>
                <div className="text-xl font-bold">{currentWeather.windSpeed} km/h</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CloudRain className="h-4 w-4" />
                  <span>Rainfall</span>
                </div>
                <div className="text-xl font-bold">{currentWeather.rainfall} mm</div>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Sun className="h-4 w-4" />
                  <span>UV Index</span>
                </div>
                <div className="text-xl font-bold">{currentWeather.uvIndex}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>7-Day Forecast</CardTitle>
          <CardDescription>Extended weather prediction for planning</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {forecast.map((day, index) => (
              <div key={index} className="flex flex-col items-center p-3 border rounded-lg hover:bg-accent transition-colors">
                <div className="font-bold text-sm mb-2">{day.day}</div>
                {getWeatherIcon(day.icon)}
                <div className="text-lg font-bold mt-2">{day.high}°</div>
                <div className="text-sm text-muted-foreground">{day.low}°</div>
                <div className="flex items-center gap-1 text-xs text-blue-600 mt-1">
                  <Droplets className="h-3 w-3" />
                  {day.rain}%
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weather Alerts */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Weather Alerts & Impact Analysis
          </CardTitle>
          <CardDescription>AI-predicted impact on farming operations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  alert.severity === "warning"
                    ? "bg-yellow-50 border-yellow-500"
                    : "bg-blue-50 border-blue-500"
                }`}
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    className={`h-5 w-5 mt-0.5 ${
                      alert.severity === "warning" ? "text-yellow-600" : "text-blue-600"
                    }`}
                  />
                  <div className="flex-1">
                    <div className="font-medium mb-1">{alert.message}</div>
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium">Impact:</span> {alert.impact}
                    </div>
                  </div>
                  <Badge variant={alert.severity === "warning" ? "default" : "secondary"}>
                    {alert.severity.toUpperCase()}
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
