import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { projects, performanceEntries, platforms } from '@/data/mockData';
import { ArrowLeft, DollarSign, TrendingUp, Target, Users, Globe } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  if (!project) return <div className="p-8 text-center"><p>Project not found</p><Button onClick={() => navigate('/projects')}>Back</Button></div>;

  const entries = performanceEntries.filter(e => e.project === project.name);
  const linkedPlatforms = platforms.filter(p => project.platforms.includes(p.name));

  const timelineData = [
    { day: 'Day 1', spend: 48, revenue: 192 },
    { day: 'Day 2', spend: 42, revenue: 168 },
    { day: 'Day 3', spend: 45, revenue: 180 },
    { day: 'Day 4', spend: 38, revenue: 152 },
    { day: 'Day 5', spend: 52, revenue: 208 },
    { day: 'Day 6', spend: 44, revenue: 176 },
    { day: 'Day 7', spend: 50, revenue: 200 },
  ];

  const kpis = [
    { label: 'Total Spend', value: project.spend, icon: DollarSign },
    { label: 'Revenue', value: project.revenue, icon: TrendingUp },
    { label: 'Linked Platforms', value: project.platforms.length, icon: Globe },
    { label: 'Users Working', value: '4', icon: Users },
    { label: 'Leads', value: project.leads.toLocaleString(), icon: Target },
    { label: 'ROAS', value: project.roas, icon: TrendingUp },
  ];

  const historyItems = [
    { date: '01 Apr 2026', action: 'Performance data updated', user: 'Amit Mehta' },
    { date: '31 Mar 2026', action: 'Budget increased to ₹5L', user: 'Super Admin' },
    { date: '28 Mar 2026', action: 'New platform linked: Meta Ads', user: 'Priya Sharma' },
    { date: '25 Mar 2026', action: 'Monthly report generated', user: 'System' },
    { date: '20 Mar 2026', action: 'User Vikram Nair added to project', user: 'Super Admin' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate('/projects')}><ArrowLeft className="w-5 h-5" /></Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-display font-bold">{project.name}</h1>
            <Badge variant={project.status === 'Active' ? 'default' : 'secondary'}>{project.status}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">{project.client} · {project.type} · {project.country}</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((kpi, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <kpi.icon className="w-4 h-4 text-primary mb-1" />
              <p className="text-xs text-muted-foreground">{kpi.label}</p>
              <p className="text-lg font-display font-bold">{kpi.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Linked Platforms */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-3">Linked Platforms & Ad Accounts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {linkedPlatforms.length > 0 ? linkedPlatforms.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">{p.icon}</div>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">Account ID: AD-{project.id}0{p.id}</p>
                  </div>
                </div>
                <Badge variant="default">{p.status}</Badge>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground">No platforms linked</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="timeline">
        <TabsList>
          <TabsTrigger value="timeline">Timeline (Charts)</TabsTrigger>
          <TabsTrigger value="report">Report</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="timeline">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Performance Timeline</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                  <Line type="monotone" dataKey="spend" stroke="hsl(var(--primary))" strokeWidth={2} name="Spend (₹K)" />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--secondary))" strokeWidth={2} name="Revenue (₹K)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="report">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold">Project Report</h3>
                <Button variant="outline" size="sm">Download PDF</Button>
              </div>
              <div className="bg-muted/30 rounded-lg p-6 min-h-[300px] border border-border">
                <h4 className="font-display font-bold text-lg mb-2">{project.name} — Monthly Report</h4>
                <p className="text-sm text-muted-foreground mb-4">Generated: April 2026</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Total Spend:</span> <strong>{project.spend}</strong></div>
                  <div><span className="text-muted-foreground">Revenue:</span> <strong>{project.revenue}</strong></div>
                  <div><span className="text-muted-foreground">Leads:</span> <strong>{project.leads.toLocaleString()}</strong></div>
                  <div><span className="text-muted-foreground">ROAS:</span> <strong>{project.roas}</strong></div>
                  <div><span className="text-muted-foreground">CPL:</span> <strong>{project.cpl}</strong></div>
                  <div><span className="text-muted-foreground">Budget Used:</span> <strong>{project.budgetUsed}%</strong></div>
                </div>
                <div className="mt-6">
                  <h5 className="font-medium mb-2">Custom Notes</h5>
                  <textarea className="w-full bg-background border border-border rounded-lg p-3 text-sm min-h-[80px]" placeholder="Add notes for this report..." />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-4">Project History</h3>
              <div className="space-y-3">
                {historyItems.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 pb-3 border-b border-border last:border-0">
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm">{h.action}</p>
                      <p className="text-xs text-muted-foreground">{h.date} · by {h.user}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProjectDetail;
