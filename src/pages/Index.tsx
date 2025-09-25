import { Header } from "@/components/layout/header";
import { ConfigForm } from "@/components/dashboard/config-form";
import { StatusPanel } from "@/components/dashboard/status-panel";
import { HistoryTable } from "@/components/dashboard/history-table";
import { useApi } from "@/hooks/use-api";

const Index = () => {
  const { status, history, loading, saveConfig, startTracking, stopTracking } = useApi();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Welcome Section */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl font-bold text-foreground">
              Welcome to Your Tracking Dashboard
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Configure your search criteria and monitor Facebook Marketplace and Gumtree 
              for the latest second-hand goods matching your interests.
            </p>
          </div>

          {/* Dashboard Grid */}
          <div className="grid gap-6 lg:grid-cols-2">
            <ConfigForm onSave={saveConfig} isLoading={loading} />
            <StatusPanel 
              status={status}
              onStart={startTracking}
              onStop={stopTracking}
              isLoading={loading}
            />
          </div>

          {/* History Section */}
          <HistoryTable items={history} isLoading={loading} />
        </div>
      </main>
    </div>
  );
};

export default Index;
