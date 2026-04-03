import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import KpiCards from "@/components/dashboard/KpiCards";
import ChartSection from "@/components/dashboard/ChartSection";
import InfoGrids from "@/components/dashboard/InfoGrids";

const Dashboard = () => {
  const { currentUser, proxyUser } = useAuth();
  const activeUser = proxyUser || currentUser;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back, <span className="font-semibold text-foreground">{activeUser?.name}</span>!{" "}
          <Badge variant="default" className="ml-1 text-[10px]">{activeUser?.role}</Badge>
        </p>
      </div>
      <KpiCards />
      <ChartSection />
      <InfoGrids />
    </div>
  );
};

export default Dashboard;
