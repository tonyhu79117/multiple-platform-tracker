import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusIndicator } from "@/components/ui/status-indicator";
import { PlayCircle, StopCircle, Clock, Activity } from "lucide-react";

interface StatusData {
  isRunning: boolean;
  lastRun?: string;
  nextRun?: string;
  totalTracked?: number;
}

interface StatusPanelProps {
  status: StatusData;
  onStart: () => void;
  onStop: () => void;
  isLoading?: boolean;
}

export function StatusPanel({ status, onStart, onStop, isLoading }: StatusPanelProps) {
  const formatTime = (timeString?: string) => {
    if (!timeString) return "Never";
    return new Date(timeString).toLocaleString();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          System Status
        </CardTitle>
        <CardDescription>
          Monitor and control the tracking system
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between">
          <StatusIndicator 
            status={status.isRunning ? "active" : "inactive"}
            label={status.isRunning ? "Tracking Active" : "Tracking Stopped"}
          />
          <div className="flex gap-2">
            <Button
              onClick={onStart}
              disabled={status.isRunning || isLoading}
              variant="default"
              size="sm"
              className="bg-success hover:bg-success/90"
            >
              <PlayCircle className="w-4 h-4 mr-2" />
              Start
            </Button>
            <Button
              onClick={onStop}
              disabled={!status.isRunning || isLoading}
              variant="destructive"
              size="sm"
            >
              <StopCircle className="w-4 h-4 mr-2" />
              Stop
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              Last Run
            </div>
            <p className="font-medium text-sm">
              {formatTime(status.lastRun)}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="w-4 h-4" />
              Next Run
            </div>
            <p className="font-medium text-sm">
              {status.isRunning ? formatTime(status.nextRun) : "Not scheduled"}
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Activity className="w-4 h-4" />
              Items Tracked
            </div>
            <p className="font-medium text-sm">
              {status.totalTracked || 0} items
            </p>
          </div>
        </div>

        {status.isRunning && (
          <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
            <p className="text-sm text-success-foreground">
              🟢 System is actively monitoring Facebook Marketplace and Gumtree for new listings
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}