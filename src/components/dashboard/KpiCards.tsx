import { Card, CardContent } from "@/components/ui/card";
import { FolderKanban, Globe2, TrendingUp, UserCheck, Users, Wallet } from "lucide-react";
import { platforms, projectChartData, projects, users } from "@/data/mockData";

const formatAmount = (valueInLakhs: number) => {
  if (valueInLakhs >= 100) return `₹${(valueInLakhs / 100).toFixed(2)}Cr`;
  return `₹${valueInLakhs.toFixed(1)}L`;
};

const KpiCards = () => {
  const totalUsers = users.length;
  const activeUsers = users.filter((user) => user.status === "Active").length;
  const pendingUsers = users.filter((user) => user.status === "Pending").length;
  const connectedPlatforms = platforms.filter((platform) => platform.status === "Connected").length;
  const expiringPlatforms = platforms.filter((platform) => platform.status === "Expiring").length;
  const liveProjects = projects.filter(
    (project) => project.status === "Active" || project.status === "Budget Warning",
  ).length;
  const budgetAlerts = projects.filter((project) => project.status === "Budget Warning").length;

  const latestIndex = projectChartData.performanceTrend.length - 1;
  const latestPerformance = projectChartData.performanceTrend[latestIndex];
  const previousPerformance = projectChartData.performanceTrend[Math.max(0, latestIndex - 1)];

  const spendChange = previousPerformance.spend
    ? ((latestPerformance.spend - previousPerformance.spend) / previousPerformance.spend) * 100
    : 0;
  const revenueChange = previousPerformance.revenue
    ? ((latestPerformance.revenue - previousPerformance.revenue) / previousPerformance.revenue) * 100
    : 0;

  const cards = [
    {
      label: "Team Members",
      value: totalUsers.toString(),
      icon: Users,
      subtitle: `${new Set(users.map((user) => user.department)).size} active departments`,
      tone: "text-muted-foreground",
    },
    {
      label: "Active Users",
      value: activeUsers.toString(),
      icon: UserCheck,
      subtitle: `${pendingUsers} pending activation`,
      tone: "text-primary",
    },
    {
      label: "Connected Platforms",
      value: connectedPlatforms.toString(),
      icon: Globe2,
      subtitle: `${expiringPlatforms} expiring connection`,
      tone: "text-muted-foreground",
    },
    {
      label: "Live Projects",
      value: liveProjects.toString(),
      icon: FolderKanban,
      subtitle: `${budgetAlerts} budget alerts`,
      tone: "text-primary",
    },
    {
      label: "Current Month Spend",
      value: formatAmount(latestPerformance.spend),
      icon: Wallet,
      subtitle: `${spendChange >= 0 ? "+" : ""}${spendChange.toFixed(1)}% vs ${previousPerformance.month}`,
      tone: spendChange >= 0 ? "text-success" : "text-destructive",
    },
    {
      label: "Current Month Revenue",
      value: formatAmount(latestPerformance.revenue),
      icon: TrendingUp,
      subtitle: `${revenueChange >= 0 ? "+" : ""}${revenueChange.toFixed(1)}% vs ${previousPerformance.month}`,
      tone: revenueChange >= 0 ? "text-success" : "text-destructive",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <Card
          key={card.label}
          className="border-border/50 bg-card/80 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        >
          <CardContent className="p-5">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                <p className="mt-2 text-3xl font-display font-bold text-foreground">{card.value}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <card.icon className="h-5 w-5" />
              </div>
            </div>
            <p className={`text-xs font-medium ${card.tone}`}>{card.subtitle}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default KpiCards;
