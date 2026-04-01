import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { chartData, projects, platforms, notifications, users } from '@/data/mockData';
import { TrendingUp, TrendingDown, Users, FolderKanban, DollarSign, Target, BarChart3, Filter } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { useNavigate } from 'react-router-dom';

const kpis = [
  { label: 'Active Users', value: '54', change: '+8%', up: true, icon: Users },
  { label: 'Active Projects', value: '47', change: '+12%', up: true, icon: FolderKanban },
  { label: 'Total Spend', value: '₹48.2L', change: '+6%', up: true, icon: DollarSign },
  { label: 'Total Revenue', value: '₹1.83Cr', change: '+15%', up: true, icon: TrendingUp },
  { label: 'Total Leads', value: '12,840', change: '+6%', up: true, icon: Target },
  { label: 'Avg CPL', value: '₹375', change: '-3%', up: false, icon: BarChart3 },
  { label: 'Avg ROAS', value: '3.8x', change: '+0.4x', up: true, icon: TrendingUp },
];

const COLORS = ['hsl(22, 80%, 53%)', 'hsl(177, 46%, 44%)', 'hsl(45, 100%, 53%)', 'hsl(192, 28%, 39%)'];

const Dashboard = () => {
  const navigate = useNavigate();
  const recentUsers = users.slice(0, 5);
  const topProjects = projects.slice(0, 5);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Agency portfolio overview — April 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => navigate('/reports/team')}>
            <Filter className="w-4 h-4 mr-1" /> Reports
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {kpis.map((kpi, i) => (
          <Card key={i} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <kpi.icon className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground">{kpi.label}</span>
              </div>
              <p className="text-xl font-display font-bold">{kpi.value}</p>
              <div className="flex items-center gap-1 mt-1">
                {kpi.up ? <TrendingUp className="w-3 h-3 text-success" /> : <TrendingDown className="w-3 h-3 text-destructive" />}
                <span className={`text-xs font-medium ${kpi.up ? 'text-success' : 'text-destructive'}`}>{kpi.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Trend */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold">Performance Trend</h3>
              <Tabs defaultValue="monthly">
                <TabsList className="h-8">
                  <TabsTrigger value="monthly" className="text-xs h-6">Monthly</TabsTrigger>
                  <TabsTrigger value="quarterly" className="text-xs h-6">Quarterly</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData.performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                <Line type="monotone" dataKey="spend" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4 }} name="Spend (₹L)" />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--secondary))" strokeWidth={2} dot={{ r: 4 }} name="Revenue (₹L)" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quarterly Spend */}
        <Card>
          <CardContent className="p-6">
            <h3 className="font-display font-semibold mb-4">Quarterly Team Spend</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={chartData.quarterlySpend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="quarter" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                <Bar dataKey="spend" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Spend (₹L)" />
                <Bar dataKey="revenue" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Revenue (₹L)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tabs: Team, Platform, Project */}
      <Tabs defaultValue="team">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="platform">Platform</TabsTrigger>
            <TabsTrigger value="project">Project</TabsTrigger>
          </TabsList>
          <Button variant="outline" size="sm" onClick={() => navigate('/reports/team')}>
            <Filter className="w-4 h-4 mr-1" /> All Reports
          </Button>
        </div>

        <TabsContent value="team">
          <Card>
            <CardContent className="p-4">
              <h4 className="font-semibold mb-3">Recently Added Users</h4>
              <div className="space-y-2">
                {recentUsers.map(u => (
                  <div key={u.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{u.avatar}</div>
                      <div>
                        <p className="text-sm font-medium">{u.name}</p>
                        <p className="text-xs text-muted-foreground">{u.role}</p>
                      </div>
                    </div>
                    <Badge variant={u.status === 'Active' ? 'default' : 'secondary'}>{u.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="platform">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3">Platform Spend Share</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={chartData.platformSpendShare} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                      {chartData.platformSpendShare.map((_, i) => (
                        <Cell key={i} fill={COLORS[i % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3">Recent Spend by Platform</h4>
                {platforms.map(p => (
                  <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded bg-muted flex items-center justify-center text-xs font-bold">{p.icon}</span>
                      <span className="text-sm">{p.name}</span>
                    </div>
                    <span className="text-sm font-semibold">{p.spendMTD}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="project">
          <Card>
            <CardContent className="p-4">
              <h4 className="font-semibold mb-3">Top Projects by Spend</h4>
              <div className="space-y-2">
                {topProjects.map((p, i) => (
                  <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0 cursor-pointer hover:bg-muted/50 rounded px-2" onClick={() => navigate(`/projects/${p.id}`)}>
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <div>
                        <p className="text-sm font-medium">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.client}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold">{p.spend}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* System Alerts */}
      <Card>
        <CardContent className="p-4">
          <h4 className="font-display font-semibold mb-3">System Alerts</h4>
          <div className="space-y-2">
            {notifications.filter(n => !n.read).map(n => (
              <div key={n.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <div className={`w-2 h-2 rounded-full shrink-0 ${n.type === 'warning' ? 'bg-warning' : n.type === 'error' ? 'bg-destructive' : 'bg-info'}`} />
                <p className="text-sm flex-1">{n.message}</p>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
