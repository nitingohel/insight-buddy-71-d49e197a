import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { users, platforms, projects, notifications, chartData } from "@/data/mockData";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  TrendingUp,
  AlertTriangle,
  Clock,
  Users as UsersIcon,
  Globe,
  FolderKanban,
  DollarSign,
  Bell,
} from "lucide-react";

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "hsl(var(--chart-6))",
];

/**
 * Dashboard grid boxes - STATIC, do not change with tab selection.
 * Shows recent 5 users, recent 5 notifications, top spend chart, platform spend pie,
 * active projects, and budget alerts.
 */
const InfoGrids = () => {
  const recentUsers = users.slice(-5).reverse();
  const recentNotifications = notifications.slice(0, 5);
  const topSpendProjects = [...projects]
    .sort((a, b) => parseFloat(b.spend.replace(/[₹L,]/g, "")) - parseFloat(a.spend.replace(/[₹L,]/g, "")))
    .slice(0, 5);
  const budgetWarningProjects = projects.filter((p) => p.budgetUsed > 80).slice(0, 5);
  const activeProjects = projects.filter((p) => p.status === "Active").slice(0, 5);

  const topSpendChart = topSpendProjects.map((p) => ({
    name: p.name.length > 10 ? p.name.slice(0, 10) + "…" : p.name,
    spend: parseFloat(p.spend.replace(/[₹L,]/g, "")),
  }));

  const tooltipStyle = {
    background: "hsl(var(--card))",
    border: "1px solid hsl(var(--border))",
    borderRadius: 8,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Recently Added Users */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <UsersIcon className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Recently Added Users</h4>
          </div>
          <div className="space-y-3  overflow-y-auto scrollbar-themed pr-1">
            {recentUsers.map((u) => (
              <div key={u.id} className="flex items-start gap-3 p-2.5 rounded-lg bg-muted/30">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {u.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.role}</p>
                  </div>
                </div>
                <Badge
                  variant={u.status === "Active" ? "default" : u.status === "Pending" ? "secondary" : "outline"}
                  className="text-[10px]"
                >
                  {u.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Notifications */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Recent Notifications</h4>
          </div>
          <div className="space-y-2  overflow-y-auto scrollbar-themed pr-1">
            {recentNotifications.map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-2.5 rounded-lg bg-muted/30">
                <div
                  className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${n.type === "warning" ? "bg-warning" : n.type === "error" ? "bg-destructive" : n.type === "success" ? "bg-success" : "bg-info"}`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm leading-snug">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.time}</p>
                </div>
                {!n.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Spend Projects Chart */}
      <Card className="border-border/50 h-full">
        <CardContent className="p-5 h-full">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Top Spenders</h4>
          </div>
          <div className="h-full flex justify-center items-center">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={topSpendChart} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fontSize: 10 }}
                  stroke="hsl(var(--muted-foreground))"
                  tickFormatter={(v) => `₹${v}L`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 10 }}
                  stroke="hsl(var(--muted-foreground))"
                  width={90}
                />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: any) => [`₹${v}L`, "Spend"]} />
                <Bar dataKey="spend" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Platform Spend Share Pie */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <h4 className="font-display font-semibold mb-4">Platform Spend Share</h4>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={chartData.platformSpendShare}
                cx="50%"
                cy="50%"
                outerRadius={70}
                innerRadius={40}
                dataKey="value"
                paddingAngle={2}
                label={({ value }) => `${value}%`}
                labelLine={{ strokeWidth: 1 }}
              >
                {chartData.platformSpendShare.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 space-y-1.5">
            {chartData.platformSpendShare.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-xs">{p.name}</span>
                </div>
                <span className="text-xs font-semibold">{p.spend}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Projects */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <FolderKanban className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Active Projects</h4>
          </div>
          <div className="space-y-3  overflow-y-auto scrollbar-themed pr-1">
            {activeProjects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-2.5 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.platforms.join(", ")}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-semibold">{p.spend}</p>
                  <p className="text-xs text-muted-foreground">ROAS: {p.roas}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Budget Alerts */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h4 className="font-display font-semibold">Budget Alerts</h4>
          </div>
          <div className="space-y-2  overflow-y-auto scrollbar-themed pr-1">
            {budgetWarningProjects.length > 0 ? (
              budgetWarningProjects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-warning/5 border border-warning/20"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-muted-foreground">Budget: {p.budget}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-warning">{p.budgetUsed}%</p>
                    <p className="text-xs text-muted-foreground">used</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">No budget alerts</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InfoGrids;
