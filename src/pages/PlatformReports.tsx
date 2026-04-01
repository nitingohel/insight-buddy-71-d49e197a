import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { platforms, chartData, platformChartData, projects } from '@/data/mockData';
import { Download, Eye, Globe, DollarSign, TrendingUp, Target, BarChart3, Layers } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart, Line, Area, Legend } from 'recharts';

const COLORS = ['hsl(22, 80%, 53%)', 'hsl(177, 46%, 44%)', 'hsl(45, 100%, 53%)', 'hsl(192, 28%, 39%)'];

const PlatformReports = () => {
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
  const [period, setPeriod] = useState('monthly');
  const [sortBy, setSortBy] = useState('spend');
  const [detailPlatform, setDetailPlatform] = useState<string | null>(null);

  const togglePlatform = (name: string) => {
    setSelectedPlatforms(prev => prev.includes(name) ? prev.filter(f => f !== name) : [...prev, name]);
  };

  const filteredPlatforms = useMemo(() => {
    let list = selectedPlatforms.length > 0 ? platforms.filter(p => selectedPlatforms.includes(p.name)) : platforms;
    return [...list].sort((a, b) => {
      if (sortBy === 'spend') return parseFloat(b.spendMTD.replace(/[₹L]/g, '')) - parseFloat(a.spendMTD.replace(/[₹L]/g, ''));
      if (sortBy === 'revenue') return parseFloat(b.avgROAS.replace('x', '')) - parseFloat(a.avgROAS.replace('x', ''));
      if (sortBy === 'roas') return parseFloat(b.avgROAS.replace('x', '')) - parseFloat(a.avgROAS.replace('x', ''));
      return 0;
    });
  }, [selectedPlatforms, sortBy]);

  const kpis = useMemo(() => {
    const totalSpend = filteredPlatforms.reduce((a, p) => a + parseFloat(p.spendMTD.replace(/[₹L]/g, '')), 0);
    const connected = filteredPlatforms.filter(p => p.status === 'Connected').length;
    const totalProjects = filteredPlatforms.reduce((a, p) => a + p.projects, 0);
    const avgRoas = filteredPlatforms.reduce((a, p) => a + parseFloat(p.avgROAS.replace('x', '')), 0) / (filteredPlatforms.length || 1);
    return [
      { label: 'Avg Spend', value: `₹${(totalSpend / (filteredPlatforms.length || 1)).toFixed(1)}L`, icon: DollarSign },
      { label: 'Total Spend', value: `₹${totalSpend.toFixed(1)}L`, icon: DollarSign },
      { label: 'Avg ROAS', value: `${avgRoas.toFixed(1)}x`, icon: TrendingUp },
      { label: 'Connected', value: `${connected}/${filteredPlatforms.length}`, icon: Globe },
      { label: 'Total Projects', value: totalProjects.toString(), icon: Layers },
      { label: 'Avg CPA', value: '₹380', icon: Target },
    ];
  }, [filteredPlatforms]);

  const budgetData = platforms.map(p => ({
    name: p.name.replace(' Ads', ''),
    budget: parseFloat(p.spendMTD.replace(/[₹L]/g, '')) * 1.15,
    actual: parseFloat(p.spendMTD.replace(/[₹L]/g, '')),
  }));

  const trendData = period === 'monthly' ? platformChartData.performanceTrend : platformChartData.quarterlySpend;

  // Detail view for a platform
  const detailData = useMemo(() => {
    if (!detailPlatform) return null;
    const p = platforms.find(pl => pl.name === detailPlatform);
    const pProjects = projects.filter(pr => pr.platforms.includes(detailPlatform));
    return { platform: p, projects: pProjects };
  }, [detailPlatform]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Platform Reports</h1>
          <p className="text-sm text-muted-foreground">Cross-platform performance comparison</p>
        </div>
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" />Export CSV</Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-muted-foreground">Select Platforms:</span>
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
          <div className="flex flex-wrap gap-3">
            {platforms.map(p => (
              <label key={p.id} className="flex items-center gap-1.5 text-sm cursor-pointer">
                <Checkbox checked={selectedPlatforms.length === 0 || selectedPlatforms.includes(p.name)} onCheckedChange={() => togglePlatform(p.name)} />
                <span>{p.name}</span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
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
            <h3 className="font-semibold mb-4">Budget Allocation vs Actual</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                <Bar dataKey="budget" fill="hsl(var(--muted))" name="Budget (₹L)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="hsl(var(--primary))" name="Actual (₹L)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Spend Share</h3>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={chartData.platformSpendShare} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                  {chartData.platformSpendShare.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Platform Performance Trend */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Platform Spend Trend — {period === 'monthly' ? '12 Months' : 'Quarterly'}</h3>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey={period === 'monthly' ? 'month' : 'quarter'} tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Legend />
              <Area type="monotone" dataKey="google" fill="hsl(22, 80%, 53%, 0.15)" stroke="hsl(22, 80%, 53%)" strokeWidth={2} name="Google" />
              <Line type="monotone" dataKey="meta" stroke="hsl(177, 46%, 44%)" strokeWidth={2} name="Meta" dot={{ r: 2 }} />
              <Line type="monotone" dataKey="bing" stroke="hsl(45, 100%, 53%)" strokeWidth={2} name="Bing" dot={{ r: 2 }} />
              <Line type="monotone" dataKey="linkedin" stroke="hsl(192, 28%, 39%)" strokeWidth={2} name="LinkedIn" dot={{ r: 2 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Platform Table */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-4">Platform Details</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Platform</TableHead>
                <TableHead>Projects</TableHead>
                <TableHead>Spend MTD</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Avg ROAS</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Share</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPlatforms.map((p, i) => {
                const share = chartData.platformSpendShare.find(s => s.name === p.name || s.name === p.name.replace(' Ads', ''));
                return (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">{p.icon}</div>
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{p.projects}</TableCell>
                    <TableCell className="font-semibold">{p.spendMTD}</TableCell>
                    <TableCell>₹{(parseFloat(p.spendMTD.replace(/[₹L]/g, '')) * parseFloat(p.avgROAS)).toFixed(1)}L</TableCell>
                    <TableCell className="font-semibold">{p.avgROAS}</TableCell>
                    <TableCell><Badge variant={p.status === 'Connected' ? 'default' : 'destructive'}>{p.status}</Badge></TableCell>
                    <TableCell><Badge variant="secondary">{share?.value || 0}%</Badge></TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setDetailPlatform(p.name)}>
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Platform Detail Dialog */}
      <Dialog open={!!detailPlatform} onOpenChange={() => setDetailPlatform(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{detailPlatform} — Detailed Report</DialogTitle></DialogHeader>
          {detailData && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-muted rounded-lg"><p className="text-lg font-bold">{detailData.platform?.spendMTD}</p><p className="text-xs text-muted-foreground">Spend MTD</p></div>
                <div className="text-center p-3 bg-muted rounded-lg"><p className="text-lg font-bold">{detailData.platform?.avgROAS}</p><p className="text-xs text-muted-foreground">Avg ROAS</p></div>
                <div className="text-center p-3 bg-muted rounded-lg"><p className="text-lg font-bold">{detailData.platform?.projects}</p><p className="text-xs text-muted-foreground">Projects</p></div>
              </div>
              <h4 className="font-semibold text-sm">Projects on {detailPlatform}</h4>
              <Table>
                <TableHeader><TableRow>
                  <TableHead>Project</TableHead><TableHead>Client</TableHead><TableHead>Spend</TableHead><TableHead>Revenue</TableHead><TableHead>ROAS</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {detailData.projects.map(p => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell>{p.client}</TableCell>
                      <TableCell>{p.spend}</TableCell>
                      <TableCell>{p.revenue}</TableCell>
                      <TableCell>{p.roas}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PlatformReports;
