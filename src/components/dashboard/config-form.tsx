import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface ConfigData {
  keywords: string;
  region: string;
  email: string;
  frequency: string;
  description?: string;
}

interface ConfigFormProps {
  onSave: (config: ConfigData) => void;
  isLoading?: boolean;
}

export function ConfigForm({ onSave, isLoading }: ConfigFormProps) {
  const { toast } = useToast();
  const [config, setConfig] = useState<ConfigData>({
    keywords: "",
    region: "",
    email: "",
    frequency: "60",
    description: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!config.keywords.trim() || !config.region || !config.email.trim()) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    onSave(config);
    toast({
      title: "Configuration Saved",
      description: "Your tracking settings have been updated successfully.",
    });
  };

  const regions = [
    { value: "sydney", label: "Sydney, NSW" },
    { value: "melbourne", label: "Melbourne, VIC" },
    { value: "brisbane", label: "Brisbane, QLD" },
    { value: "perth", label: "Perth, WA" },
    { value: "adelaide", label: "Adelaide, SA" },
    { value: "canberra", label: "Canberra, ACT" },
    { value: "darwin", label: "Darwin, NT" },
    { value: "hobart", label: "Hobart, TAS" }
  ];

  const frequencies = [
    { value: "30", label: "Every 30 minutes" },
    { value: "60", label: "Every hour" },
    { value: "180", label: "Every 3 hours" },
    { value: "360", label: "Every 6 hours" },
    { value: "720", label: "Every 12 hours" },
    { value: "1440", label: "Daily" }
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          ⚙️ Tracking Configuration
        </CardTitle>
        <CardDescription>
          Set up your search criteria and notification preferences for tracking second-hand goods.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="keywords">Search Keywords *</Label>
              <Textarea
                id="keywords"
                placeholder="e.g., iPhone 13, MacBook Pro, Gaming Chair"
                value={config.keywords}
                onChange={(e) => setConfig(prev => ({ ...prev, keywords: e.target.value }))}
                className="min-h-[80px]"
              />
              <p className="text-xs text-muted-foreground">
                Enter keywords separated by commas
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="region">Target Region *</Label>
                <Select value={config.region} onValueChange={(value) => setConfig(prev => ({ ...prev, region: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a region" />
                  </SelectTrigger>
                  <SelectContent>
                    {regions.map(region => (
                      <SelectItem key={region.value} value={region.value}>
                        {region.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="frequency">Check Frequency</Label>
                <Select value={config.frequency} onValueChange={(value) => setConfig(prev => ({ ...prev, frequency: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {frequencies.map(freq => (
                      <SelectItem key={freq.value} value={freq.value}>
                        {freq.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Notification Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={config.email}
              onChange={(e) => setConfig(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Input
              id="description"
              placeholder="e.g., Looking for gaming equipment under $500"
              value={config.description}
              onChange={(e) => setConfig(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-primary to-info hover:opacity-90 transition-opacity"
            disabled={isLoading}
          >
            {isLoading ? "Saving..." : "Save Configuration"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}