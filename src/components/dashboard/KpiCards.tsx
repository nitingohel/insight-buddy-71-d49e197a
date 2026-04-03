import { Card, CardContent } from "@/components/ui/card";
import { FolderKanban, TrendingUp, Wallet, Target, BarChart3, Users } from "lucide-react";
import { projects } from "@/data/mockData";
import { useMemo } from "react";

const parseSpend = (s: string) => {
  const num = parseFloat(s.replace(/[₹L,]/g, ""));
  return isNaN(num) ? 0 : num;
};

const KpiCards = () => {
  const kpis = useMemo(() => {
    const activeProjects = projects.filter(p => p.status === "Active" || p.status === "Budget Warning").length;
    const totalSpend = projects.reduce((sum, p) => sum + parseSpend(p.spend), 0);
    const totalRevenue = projects.reduce((sum, p) => sum + parseSpend(p.revenue), 0);
    const totalLeads = projects.reduce((sum, p) => sum + p.leads, 0);
    const validCPL = projects.filter(p => parseFloat(p.cpl.replace("₹", "")) > 0);
    const avgCPL = validCPL.length > 0
      ? validCPL.reduce((sum, p) => sum + parseFloat(p.cpl.replace("₹", "")), 0) / validCPL.length
      : 0;
    const validROAS = projects.filter(p => parseFloat(p.roas) > 0);
    const avgROAS = validROAS.length > 0
      ? validROAS.reduce((sum, p) => sum + parseFloat(p.roas), 0) / validROAS.length
      : 0;

    return { activeProjects, totalSpend, totalRevenue, totalLeads, avgCPL, avgROAS };
  }, []);

  const formatAmount = (v: number) => {
    if (v >= 100) return `₹${(v / 100).toFixed(1)}Cr`;
    return `₹${v.toFixed(1)}L`;
  };

  const cards = [
    {
      label: "Active Projects",
      value: kpis.activeProjects.toString(),
      icon: FolderKanban,
      subtitle: `${projects.length} total projects`,
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      label: "Total Spend",
      value: formatAmount(kpis.totalSpend),
      icon: Wallet,
      subtitle: "Across all projects",
      color: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    },
    {
      label: "Total Revenue",
      value: formatAmount(kpis.totalRevenue),
      icon: TrendingUp,
      subtitle: "Generated revenue",
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      label: "Average CPL",
      value: `₹${Math.round(kpis.avgCPL)}`,
      icon: Target,
      subtitle: "Cost per lead",
      color: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
    },
    {
      label: "Average ROAS",
      value: `${kpis.avgROAS.toFixed(1)}x`,
      icon: BarChart3,
      subtitle: "Return on ad spend",
      color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",
    },
    {
      label: "Total Leads",
      value: kpis.totalLeads.toLocaleString("en-IN"),
      icon: Users,
      subtitle: "All conversions",
      color: "bg-pink-500/10 text-pink-600 dark:text-pink-400",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
      {cards.map((card) => (
        <Card
          key={card.label}
          className="border-border/50 bg-card shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
        >
          <CardContent className="p-5">
            <div className="mb-3 flex items-start justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{card.label}</p>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.color}`}>
                <card.icon className="h-5 w-5" />
              </div>
            </div>
            <p className="text-2xl font-display font-bold text-foreground">{card.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{card.subtitle}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default KpiCards;
