import { useAuth } from "@/contexts/AuthContext";
import { Badge } from "@/components/ui/badge";
import KpiCards from "@/components/dashboard/KpiCards";
import ChartSection from "@/components/dashboard/ChartSection";
import InfoGrids from "@/components/dashboard/InfoGrids";
import SwitchUserDropdown from "@/components/shared/SwitchUserDropdown";
type DateFilter =
  | "today"
  | "yesterday"
  | "lastweek"
  | "14days"
  | "7days"
  | "1month"
  | "6months"
  | "quarterly"
  | "custom";

const DATE_FILTERS: { key: DateFilter; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "yesterday", label: "Yesterday" },
  { key: "lastweek", label: "Last Week" },
  { key: "14days", label: "Last 14 Days" },
  { key: "7days", label: "Last 7 Days" },
  { key: "1month", label: "Last Month" },
  { key: "6months", label: "Last 6 Months" },
  { key: "quarterly", label: "Quarterly" },
  { key: "custom", label: "Custom" },
];

const Dashboard = () => {
  const { currentUser, proxyUser, proxyLogin, exitProxy } = useAuth();
  const activeUser = proxyUser || currentUser;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-display font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Welcome back, <span className="font-semibold text-foreground">{activeUser?.name}</span>!{" "}
            <Badge variant="default" className="ml-1 text-[10px]">
              {activeUser?.role}
            </Badge>
          </p>
        </div>
        {proxyUser && (
          <SwitchUserDropdown
            currentProxyUser={proxyUser}
            onSwitchUser={(u) => proxyLogin(u.id)}
            onBackToAdmin={exitProxy}
          />
        )}
      </div>
      <Select value={dateFilter} onValueChange={(v) => setDateFilter(v as DateFilter)}>
        <SelectTrigger className="w-[180px] h-9 text-xs">
          <Calendar className="w-3.5 h-3.5 mr-1.5" />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {DATE_FILTERS.map((f) => (
            <SelectItem key={f.key} value={f.key}>
              {f.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <KpiCards />
      <ChartSection />
      <InfoGrids />
    </div>
  );
};

export default Dashboard;
