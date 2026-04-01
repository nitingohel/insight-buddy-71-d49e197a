import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { users, platforms, projects, notifications, chartData } from '@/data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, AlertTriangle, Clock, Users as UsersIcon } from 'lucide-react';

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

const InfoGrids = () => {
  const recentUsers = users.slice(-5).reverse();
  const budgetWarningProjects = projects.filter(p => p.budgetUsed > 80);
  const topROASProjects = [...projects].sort((a, b) => parseFloat(b.roas) - parseFloat(a.roas)).slice(0, 5);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Recently Added Users */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <UsersIcon className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Recently Added Users</h4>
          </div>
          <div className="space-y-3">
            {recentUsers.map(u => (
              <div key={u.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {u.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.role}</p>
                  </div>
                </div>
                <Badge variant={u.status === 'Active' ? 'default' : u.status === 'Pending' ? 'secondary' : 'outline'} className="text-[10px]">
                  {u.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Spend Share */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <h4 className="font-display font-semibold mb-4">Platform Spend Share</h4>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={chartData.platformSpendShare}
                cx="50%"
                cy="50%"
                outerRadius={70}
                innerRadius={40}
                dataKey="value"
                label={({ name, value }) => `${name} ${value}%`}
                labelLine={{ strokeWidth: 1 }}
              >
                {chartData.platformSpendShare.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {chartData.platformSpendShare.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span>{p.name}</span>
                </div>
                <span className="font-semibold">{p.spend}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Spend by Platform */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <h4 className="font-display font-semibold mb-4">Recent Spend by Platform</h4>
          <div className="space-y-3">
            {platforms.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {p.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.projects} projects</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{p.spendMTD}</p>
                  <p className="text-xs text-muted-foreground">ROAS: {p.avgROAS}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top ROAS Projects */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Top Projects by ROAS</h4>
          </div>
          <div className="space-y-3">
            {topROASProjects.map((p, i) => (
              <div key={p.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.client}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-primary">{p.roas}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Budget Warnings */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h4 className="font-display font-semibold">Budget Alerts</h4>
          </div>
          <div className="space-y-3">
            {budgetWarningProjects.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-warning/5 border border-warning/20">
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">Budget: {p.budget}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-warning">{p.budgetUsed}%</p>
                  <p className="text-xs text-muted-foreground">used</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Alerts */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">System Alerts</h4>
          </div>
          <div className="space-y-2">
            {notifications.filter(n => !n.read).map(n => (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <div className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${
                  n.type === 'warning' ? 'bg-warning' : n.type === 'error' ? 'bg-destructive' : 'bg-info'
                }`} />
                <div className="flex-1">
                  <p className="text-sm">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InfoGrids;
