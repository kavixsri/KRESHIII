import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Bell, AlertTriangle, CheckCircle, Info, X, Filter } from "lucide-react";

interface Notification {
  id: number;
  type: "critical" | "warning" | "info" | "success";
  title: string;
  message: string;
  time: string;
  read: boolean;
  priority: "high" | "medium" | "low";
  category: string;
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, type: "critical", title: "Pest Detection Alert", message: "Corn Rootworm detected in Field A - North Section. Immediate action required.", time: "5 minutes ago", read: false, priority: "high", category: "threats" },
    { id: 2, type: "warning", title: "Low Battery Warning", message: "Drone Beta battery at 15%. Returning to charging station.", time: "12 minutes ago", read: false, priority: "medium", category: "equipment" },
    { id: 3, type: "info", title: "Weather Update", message: "Heavy rainfall predicted for Wednesday. Consider rescheduling outdoor operations.", time: "1 hour ago", read: false, priority: "medium", category: "weather" },
    { id: 4, type: "success", title: "Scan Complete", message: "Field B multispectral scan completed successfully. Results ready for analysis.", time: "2 hours ago", read: true, priority: "low", category: "scanning" },
    { id: 5, type: "warning", title: "Soil Nutrient Low", message: "Nitrogen levels below optimal in Field A - South Border.", time: "3 hours ago", read: true, priority: "medium", category: "nutrients" },
    { id: 6, type: "info", title: "Planting Schedule", message: "Optimal planting window for soybeans opens this weekend.", time: "5 hours ago", read: true, priority: "low", category: "planning" },
    { id: 7, type: "success", title: "Compost Ready", message: "Premium compost batch #47 ready for sale. Buyers have been notified.", time: "6 hours ago", read: true, priority: "low", category: "waste" },
    { id: 8, type: "critical", title: "Equipment Malfunction", message: "Irrigation pump #3 requires immediate maintenance.", time: "8 hours ago", read: true, priority: "high", category: "equipment" },
    { id: 9, type: "info", title: "AI Analysis Complete", message: "5-year crop rotation plan has been updated based on new soil data.", time: "Yesterday", read: true, priority: "medium", category: "planning" },
    { id: 10, type: "success", title: "Harvest Milestone", message: "Field C wheat harvest completed 2 days ahead of schedule.", time: "2 days ago", read: true, priority: "low", category: "execution" }
  ]);

  const [filter, setFilter] = useState<string>("all");

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "critical": return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case "warning": return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case "info": return <Info className="h-5 w-5 text-blue-500" />;
      case "success": return <CheckCircle className="h-5 w-5 text-green-500" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case "critical": return "border-l-red-500";
      case "warning": return "border-l-yellow-500";
      case "info": return "border-l-blue-500";
      case "success": return "border-l-green-500";
      default: return "border-l-gray-500";
    }
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const dismissNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filterNotifications = (category: string) => {
    if (category === "all") return notifications;
    if (category === "unread") return notifications.filter(n => !n.read);
    return notifications.filter(n => n.category === category);
  };

  const filteredNotifications = filterNotifications(filter);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Center
                {unreadCount > 0 && (
                  <Badge variant="destructive" className="ml-2">
                    {unreadCount} New
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>
                Manage all system notifications and alerts
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Mark All Read
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">
                All ({notifications.length})
              </TabsTrigger>
              <TabsTrigger value="unread">
                Unread ({unreadCount})
              </TabsTrigger>
              <TabsTrigger value="threats">
                Threats
              </TabsTrigger>
              <TabsTrigger value="equipment">
                Equipment
              </TabsTrigger>
              <TabsTrigger value="weather">
                Weather
              </TabsTrigger>
              <TabsTrigger value="scanning">
                Scanning
              </TabsTrigger>
            </TabsList>

            <TabsContent value={filter} className="mt-6">
              {filteredNotifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Bell className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No notifications in this category</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredNotifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 border-l-4 rounded-lg transition-all ${getBorderColor(notification.type)} ${
                        notification.read ? "bg-muted/30" : "bg-background"
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="mt-1">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2">
                              <h4 className={`font-medium ${!notification.read ? "font-bold" : ""}`}>
                                {notification.title}
                              </h4>
                              {!notification.read && (
                                <div className="h-2 w-2 rounded-full bg-blue-500" />
                              )}
                            </div>
                            <Badge variant={notification.priority === "high" ? "destructive" : "outline"}>
                              {notification.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">{notification.time}</span>
                            <div className="flex gap-2">
                              {!notification.read && (
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => markAsRead(notification.id)}
                                >
                                  Mark as Read
                                </Button>
                              )}
                              <Button variant="ghost" size="sm">
                                View Details
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => dismissNotification(notification.id)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Preferences</CardTitle>
          <CardDescription>Configure which notifications you want to receive</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { category: "Critical Threats", enabled: true, description: "Pest detection and severe weather" },
              { category: "Equipment Alerts", enabled: true, description: "Maintenance and malfunction warnings" },
              { category: "Weather Updates", enabled: true, description: "Daily forecasts and severe alerts" },
              { category: "Scan Results", enabled: true, description: "Completed scans and analyses" },
              { category: "Planning Reminders", enabled: false, description: "Planting schedules and milestones" },
              { category: "Waste Management", enabled: false, description: "Compost production updates" }
            ].map((pref, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{pref.category}</div>
                  <div className="text-sm text-muted-foreground">{pref.description}</div>
                </div>
                <Badge variant={pref.enabled ? "default" : "outline"}>
                  {pref.enabled ? "Enabled" : "Disabled"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
