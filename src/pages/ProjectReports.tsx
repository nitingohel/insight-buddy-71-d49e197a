import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { projects, projectChartData, chartData } from '@/data/mockData';
import { Download, Eye, BarChart3, DollarSign, TrendingUp, Target, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Line, Area, Legend } from 'recharts';

const ProjectReports = () => {
  const navigate = useNavigate();
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);
  const [period, setPeriod] = useState('monthly');
  const [sortBy, setSortBy] = useState('spend');

  const toggleProject = (id: string) => {
    setSelectedProjects(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const filteredProjects = useMemo(() => {
    let list = selectedProjects.length > 0 ? projects.filter(p => selectedProjects.includes(p.id)) : projects;
    return [...list].sort((a, b) => {
      if (sortBy === 'spend') return parseFloat(b.spend.replace(/[₹L]/g, '')) - parseFloat(a.spend.replace(/[₹L]/g, ''));
      if (sortBy === 'revenue') return parseFloat(b.revenue.replace(/[₹L]/g, '')) - parseFloat(a.revenue.replace(/[₹L]/g, ''));
      if (sortBy === 'leads') return b.leads - a.leads;
      if (sortBy === 'roas') return parseFloat(b.roas) - parseFloat(a.roas);
      if (sortBy === 'cpa') return parseFloat(a.cpl.replace('₹', '')) - parseFloat(b.cpl.replace('₹', ''));
      return 0;
    });
  }, [selectedProjects, sortBy]);

  const kpis = useMemo(() => {
    const totalSpend = filteredProjects.reduce((a, p) => a + parseFloat(p.spend.replace(/[₹L]/g, '')), 0);
    const totalRevenue = filteredProjects.reduce((a, p) => a + parseFloat(p.revenue.replace(/[₹L]/g, '')), 0);
    const totalLeads = filteredProjects.reduce((a, p) => a + p.leads, 0);
    const avgRoas = filteredProjects.reduce((a, p) => a + parseFloat(p.roas), 0) / (filteredProjects.length || 1);
    const avgCpa = filteredProjects.reduce((a, p) => a + parseFloat(p.cpl.replace('₹', '')), 0) / (filteredProjects.length || 1);
    return [
      { label: 'Total Spend', value: `₹${totalSpend.toFixed(1)}L`, icon: DollarSign },
      { label: 'Revenue', value: `₹${totalRevenue.toFixed(1)}L`, icon: TrendingUp },
      { label: 'Avg ROAS', value: `${avgRoas.toFixed(2)}x`, icon: Target },
      { label: 'Avg CPA', value: `₹${Math.round(avgCpa)}`, icon: DollarSign },
      { label: 'Total Leads', value: totalLeads.toLocaleString(), icon: Layers },
    ];
  }, [filteredProjects]);

  const trendData = period === 'monthly' ? projectChartData.performanceTrend : projectChartData.quarterlySpend;

  const topProjectsChart = filteredProjects.slice(0, 6).map(p => ({
    name: p.name.length > 12 ? p.name.slice(0, 12) + '…' : p.name,
    spend: parseFloat(p.spend.replace(/[₹L]/g, '')),
    revenue: parseFloat(p.revenue.replace(/[₹L]/g, '')),
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Project Reports</h1>
          <p className="text-sm text-muted-foreground">All {projects.length} campaigns ranked by performance</p>
        </div>
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" />Export CSV</Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted-foreground">Select Projects:</span>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="quarterly">Quarterly</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="spend">Spend</SelectItem>
                  <SelectItem value="revenue">Revenue</SelectItem>
                  <SelectItem value="leads">Leads</SelectItem>
                  <SelectItem value="roas">ROAS</SelectItem>
                  <SelectItem value="cpa">CPA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {projects.map(p => (
              <label key={p.id} className="flex items-center gap-1.5 text-sm cursor-pointer">
                <Checkbox checked={selectedProjects.length === 0 || selectedProjects.includes(p.id)} onCheckedChange={() => toggleProject(p.id)} />
                <span className="truncate max-w-[120px]">{p.name}</span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {kpis.map((k, i) => (
          <Card key={i}>
            <CardContent className="p-4 text-center">
              <k.icon className="w-4 h-4 mx-auto mb-1 text-primary" />
              <p className="text-xl font-display font-bold">{k.value}</p>
              <p className="text-[10px] text-muted-foreground">{k.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Performance Trend — {period === 'monthly' ? '12 Months' : 'Quarterly'}</h3>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey={period === 'monthly' ? 'month' : 'quarter'} tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" angle={-30} textAnchor="end" height={50} />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                <Legend />
                <Area type="monotone" dataKey="spend" fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--primary))" strokeWidth={2} name="Spend (₹L)" />
                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--secondary))" strokeWidth={2} name="Revenue (₹L)" dot={{ r: 3 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Top Projects — Spend vs Revenue</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={topProjectsChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                <Bar dataKey="spend" fill="hsl(var(--primary))" name="Spend (₹L)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="revenue" fill="hsl(var(--secondary))" name="Revenue (₹L)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Project Table */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-4">Project Details</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Spend</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>CPL</TableHead>
                <TableHead>ROAS</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProjects.map((p, i) => (
                <TableRow key={p.id}>
                  <TableCell className="font-bold">{i + 1}</TableCell>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-sm">{p.client}</TableCell>
                  <TableCell><Badge variant="outline" className="text-xs">{p.type}</Badge></TableCell>
                  <TableCell className="font-semibold">{p.spend}</TableCell>
                  <TableCell>{p.revenue}</TableCell>
                  <TableCell>{p.leads.toLocaleString()}</TableCell>
                  <TableCell>{p.cpl}</TableCell>
                  <TableCell className="font-semibold">{p.roas}</TableCell>
                  <TableCell><Badge variant={p.status === 'Active' ? 'default' : 'secondary'}>{p.status}</Badge></TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/projects/${p.id}`)}>
                      <Eye className="w-3.5 h-3.5" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProjectReports;
