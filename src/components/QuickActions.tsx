import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Plane, 
  FileText, 
  AlertTriangle, 
  Scan, 
  Sparkles,
  Download,
  Bell,
  Settings,
  Zap,
  PlayCircle
} from "lucide-react";
import { toast } from "sonner@2.0.3";

export function QuickActions() {
  const [isScanning, setIsScanning] = useState(false);

  const handleDeployScan = () => {
    setIsScanning(true);
    toast.success("Drone scan initiated!", {
      description: "Drone Alpha deploying to Field A - North section"
    });
    setTimeout(() => setIsScanning(false), 3000);
  };

  const handleGenerateReport = () => {
    toast.success("Report generated!", {
      description: "Comprehensive field analysis report ready for download"
    });
  };

  const handleEmergencyAlert = () => {
    toast.error("Emergency alert activated!", {
      description: "All drones returning to base. Field supervisors notified."
    });
  };

  const handleAIAnalysis = () => {
    toast.info("AI analysis running...", {
      description: "Processing multispectral data from all field zones"
    });
  };

  const quickActions = [
    {
      title: "Deploy Drone Scan",
      description: "Immediate multispectral scan of priority zones",
      icon: <Plane className="h-6 w-6" />,
      color: "bg-blue-500 hover:bg-blue-600",
      action: handleDeployScan,
      loading: isScanning
    },
    {
      title: "Generate Report",
      description: "Create comprehensive field analysis PDF",
      icon: <FileText className="h-6 w-6" />,
      color: "bg-green-500 hover:bg-green-600",
      action: handleGenerateReport
    },
    {
      title: "Emergency Alert",
      description: "Activate emergency protocols and recall drones",
      icon: <AlertTriangle className="h-6 w-6" />,
      color: "bg-red-500 hover:bg-red-600",
      action: handleEmergencyAlert
    },
    {
      title: "AI Quick Analysis",
      description: "Run instant AI diagnostics on all fields",
      icon: <Sparkles className="h-6 w-6" />,
      color: "bg-purple-500 hover:bg-purple-600",
      action: handleAIAnalysis
    }
  ];

  const shortcutActions = [
    { label: "Start Execution", icon: <PlayCircle className="h-4 w-4" />, badge: "Field B Ready" },
    { label: "View All Threats", icon: <AlertTriangle className="h-4 w-4" />, badge: "4 Active" },
    { label: "Equipment Status", icon: <Settings className="h-4 w-4" />, badge: "All OK" },
    { label: "Export Data", icon: <Download className="h-4 w-4" />, badge: null },
    { label: "Notifications", icon: <Bell className="h-4 w-4" />, badge: "12 New" },
    { label: "Quick Scan", icon: <Scan className="h-4 w-4" />, badge: null }
  ];

  return (
    <div className="space-y-6">
      {/* Primary Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Quick Actions Dashboard
          </CardTitle>
          <CardDescription>
            One-click access to critical operations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                disabled={action.loading}
                className={`${action.color} text-white p-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  {action.loading ? (
                    <div className="animate-spin">{action.icon}</div>
                  ) : (
                    action.icon
                  )}
                  <div>
                    <div className="font-bold text-lg">{action.title}</div>
                    <div className="text-sm opacity-90 mt-1">{action.description}</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Shortcut Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Shortcut Actions</CardTitle>
          <CardDescription>Quick access to common tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {shortcutActions.map((shortcut, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2"
                onClick={() => toast.info(`${shortcut.label} clicked`)}
              >
                {shortcut.icon}
                <span className="text-xs text-center">{shortcut.label}</span>
                {shortcut.badge && (
                  <Badge variant="secondary" className="text-xs">
                    {shortcut.badge}
                  </Badge>
                )}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Actions Log */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Actions</CardTitle>
          <CardDescription>Last 5 quick actions performed</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {[
              { action: "Drone scan deployed to Field A", time: "2 minutes ago", user: "System Auto" },
              { action: "Weekly report generated", time: "1 hour ago", user: "Admin" },
              { action: "AI analysis completed", time: "3 hours ago", user: "AI Engine" },
              { action: "Emergency protocol test", time: "Yesterday", user: "Admin" },
              { action: "Equipment status check", time: "Yesterday", user: "Supervisor" }
            ].map((log, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-accent transition-colors">
                <div className="flex-1">
                  <div className="font-medium text-sm">{log.action}</div>
                  <div className="text-xs text-muted-foreground">{log.time} • {log.user}</div>
                </div>
                <Button variant="ghost" size="sm">View</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
