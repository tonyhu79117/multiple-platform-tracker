import { Search, Activity } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-primary to-info rounded-xl">
              <Search className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">
                Multi-Platform Tracker
              </h1>
              <p className="text-sm text-muted-foreground">
                Australian Second-Hand Goods Monitor
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">
              Monitoring Facebook Marketplace & Gumtree
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}