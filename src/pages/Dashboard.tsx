import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import KpiCards from "@/components/dashboard/KpiCards";
import DashboardTabs from "@/components/dashboard/DashboardTabs";
import ChartSection from "@/components/dashboard/ChartSection";
import InfoGrids from "@/components/dashboard/InfoGrids";

const Dashboard = () => {
  const { currentUser, proxyUser } = useAuth();
  const activeUser = proxyUser || currentUser;
  const [activeTab, setActiveTab] = useState<"users" | "platforms" | "projects">("users");

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back, {activeUser?.name}!{" "}
          <Badge variant="default" className="ml-1 text-[10px]">
            {activeUser?.role}
          </Badge>
        </p>
      </div>

      {/* KPI Cards */}
      <KpiCards />

      {/* Glass Tabs */}
      <DashboardTabs activeTab={activeTab} onChange={setActiveTab} />

      {/* Chart Section */}
      <ChartSection activeTab={activeTab} />

      {/* Info Grids */}
      <InfoGrids />
    </div>
  );
};

export default Dashboard;
