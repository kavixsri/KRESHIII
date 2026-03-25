import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Mic, MicOff, Volume2, Radio, Sparkles } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function VoiceCommands() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [lastCommand, setLastCommand] = useState("");

  const voiceCommands = [
    { command: "Show Field A nitrogen levels", category: "Analysis" },
    { command: "Deploy drone to North section", category: "Operations" },
    { command: "Generate weekly report", category: "Reports" },
    { command: "Check soil health", category: "Analysis" },
    { command: "Start irrigation in Field B", category: "Operations" },
    { command: "Show threat status", category: "Monitoring" },
    { command: "What's the weather forecast", category: "Information" },
    { command: "Schedule planting for tomorrow", category: "Planning" },
    { command: "Show drone battery status", category: "Equipment" },
    { command: "Export data to PDF", category: "Reports" }
  ];

  const recentCommands = [
    { command: "Show Field A nitrogen levels", response: "Field A nitrogen: 68%. Status: Optimal", time: "2 min ago" },
    { command: "Deploy drone to North section", response: "Drone Alpha deployed. ETA: 3 minutes", time: "15 min ago" },
    { command: "Check soil health", response: "Average soil health: 87%. All fields above threshold", time: "1 hour ago" }
  ];

  const toggleListening = () => {
    setIsListening(!isListening);
    
    if (!isListening) {
      toast.info("Voice recognition activated", {
        description: "Listening for commands..."
      });
      
      // Simulate voice recognition
      setTimeout(() => {
        const sampleCommands = [
          "Show Field A nitrogen levels",
          "Deploy drone to North section",
          "Check soil health"
        ];
        const randomCommand = sampleCommands[Math.floor(Math.random() * sampleCommands.length)];
        setTranscript(randomCommand);
        setLastCommand(randomCommand);
        
        setTimeout(() => {
          setIsListening(false);
          toast.success("Command executed!", {
            description: randomCommand
          });
        }, 2000);
      }, 1500);
    } else {
      toast.info("Voice recognition stopped");
    }
  };

  const executeCommand = (command: string) => {
    toast.success("Command executed!", {
      description: command
    });
    setLastCommand(command);
  };

  return (
    <div className="space-y-6">
      {/* Voice Control Interface */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mic className="h-5 w-5" />
            Voice Command Center
          </CardTitle>
          <CardDescription>
            Control KRESHI using natural language voice commands
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Microphone Control */}
            <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg">
              <button
                onClick={toggleListening}
                className={`relative w-32 h-32 rounded-full transition-all transform hover:scale-105 active:scale-95 ${
                  isListening 
                    ? "bg-red-500 hover:bg-red-600 animate-pulse" 
                    : "bg-blue-500 hover:bg-blue-600"
                } shadow-lg`}
              >
                {isListening ? (
                  <MicOff className="h-16 w-16 text-white mx-auto" />
                ) : (
                  <Mic className="h-16 w-16 text-white mx-auto" />
                )}
                
                {isListening && (
                  <div className="absolute inset-0 rounded-full border-4 border-red-300 animate-ping" />
                )}
              </button>
              
              <div className="mt-4 text-center">
                <Badge variant={isListening ? "destructive" : "default"} className="mb-2">
                  {isListening ? "● LISTENING" : "Ready to Listen"}
                </Badge>
                <p className="text-sm text-muted-foreground">
                  {isListening 
                    ? "Speak your command now..." 
                    : "Click the microphone to start"}
                </p>
              </div>
            </div>

            {/* Live Transcript */}
            {transcript && (
              <div className="p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Volume2 className="h-4 w-4" />
                  <span className="font-medium text-sm">Recognized Command:</span>
                </div>
                <p className="text-lg font-bold">{transcript}</p>
              </div>
            )}

            {/* AI Processing Status */}
            {isListening && (
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <Sparkles className="h-5 w-5 text-blue-600 animate-spin" />
                <div>
                  <div className="font-medium text-blue-900">AI Processing...</div>
                  <div className="text-sm text-blue-700">Analyzing voice input and executing command</div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Available Commands */}
      <Card>
        <CardHeader>
          <CardTitle>Available Voice Commands</CardTitle>
          <CardDescription>
            Try these commands or speak naturally - our AI understands context
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {voiceCommands.map((cmd, index) => (
              <div
                key={index}
                className="p-3 border rounded-lg hover:bg-accent transition-colors cursor-pointer"
                onClick={() => executeCommand(cmd.command)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Mic className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{cmd.command}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {cmd.category}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Commands History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Voice Commands</CardTitle>
          <CardDescription>
            History of executed voice commands and responses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentCommands.map((item, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Radio className="h-4 w-4 text-green-500" />
                    <span className="font-medium">{item.command}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </div>
                <div className="pl-6 text-sm text-muted-foreground">
                  <span className="font-medium">Response:</span> {item.response}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Voice Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Voice Recognition Settings</CardTitle>
          <CardDescription>
            Configure voice command preferences
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { setting: "Wake Word Detection", enabled: true, description: "Activate with 'Hey KRESHI'" },
              { setting: "Continuous Listening", enabled: false, description: "Always listen for commands" },
              { setting: "Voice Feedback", enabled: true, description: "Speak responses aloud" },
              { setting: "Command Confirmation", enabled: true, description: "Confirm before executing" }
            ].map((setting, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex-1">
                  <div className="font-medium">{setting.setting}</div>
                  <div className="text-sm text-muted-foreground">{setting.description}</div>
                </div>
                <Badge variant={setting.enabled ? "default" : "outline"}>
                  {setting.enabled ? "Enabled" : "Disabled"}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Language Support */}
      <Card>
        <CardHeader>
          <CardTitle>Language Support</CardTitle>
          <CardDescription>
            Supported languages for voice commands
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { lang: "English", code: "EN", active: true },
              { lang: "Hindi", code: "HI", active: true },
              { lang: "Marathi", code: "MR", active: true },
              { lang: "Tamil", code: "TA", active: false },
              { lang: "Telugu", code: "TE", active: false },
              { lang: "Kannada", code: "KN", active: false },
              { lang: "Bengali", code: "BN", active: false },
              { lang: "Punjabi", code: "PA", active: false }
            ].map((language, index) => (
              <div
                key={index}
                className={`p-3 border rounded-lg text-center ${
                  language.active ? "bg-green-50 border-green-300" : ""
                }`}
              >
                <div className="font-bold">{language.code}</div>
                <div className="text-sm">{language.lang}</div>
                {language.active && (
                  <Badge variant="default" className="mt-1 text-xs">Active</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
