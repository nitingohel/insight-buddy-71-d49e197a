import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { users, chartData, projects, platforms } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, Download, TrendingUp, Users as UsersIcon, DollarSign, Target, BarChart3, ArrowLeft, FolderKanban } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ComposedChart, Area, Legend } from 'recharts';
import GlassTabs from '@/components/shared/GlassTabs';

const TeamReports = () => {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [period, setPeriod] = useState('monthly');
  const [sortBy, setSortBy] = useState('spend');
  const [proxyView, setProxyView] = useState<typeof users[0] | null>(null);
  const [proxyTab, setProxyTab] = useState('report');
  const [metricsFilter, setMetricsFilter] = useState('all');
  const { proxyLogin } = useAuth();

  const activeUsers = users.filter(u => u.status === 'Active');
  const filteredUsers = useMemo(() => {
    let list = selectedUsers.length > 0 ? users.filter(u => selectedUsers.includes(u.id)) : users;
    return [...list].sort((a, b) => {
      const aData = chartData.userMonthlySpend.find(d => d.name === a.name);
      const bData = chartData.userMonthlySpend.find(d => d.name === b.name);
      if (sortBy === 'spend') return (bData?.total || 0) - (aData?.total || 0);
      if (sortBy === 'revenue') return (bData?.total || 0) * 3.8 - (aData?.total || 0) * 3.8;
      if (sortBy === 'leads') return b.projects - a.projects;
      if (sortBy === 'roas') return 0;
      if (sortBy === 'cpa') return 0;
      return 0;
    });
  }, [selectedUsers, sortBy]);

  const toggleUser = (id: string) => {
    setSelectedUsers(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  const kpis = useMemo(() => {
    const list = filteredUsers;
    const totalSpend = list.reduce((a, u) => {
      const d = chartData.userMonthlySpend.find(s => s.name === u.name);
      return a + (d?.total || 0);
    }, 0);
    return [
      { label: 'Total Users', value: list.length.toString(), icon: UsersIcon },
      { label: 'Total Spend', value: `₹${totalSpend.toFixed(1)}L`, icon: DollarSign },
      { label: 'Revenue', value: `₹${(totalSpend * 3.8).toFixed(1)}L`, icon: TrendingUp },
      { label: 'Avg ROAS', value: '3.8x', icon: Target },
      { label: 'Total Leads', value: Math.round(totalSpend * 1000 / 380).toLocaleString(), icon: BarChart3 },
      { label: 'Avg CPA', value: '₹380', icon: DollarSign },
      { label: 'Active Users', value: list.filter(u => u.status === 'Active').length.toString(), icon: UsersIcon },
    ];
  }, [filteredUsers]);

  const trendData = useMemo(() => {
    if (period === 'monthly') return chartData.performanceTrend;
    return chartData.quarterlySpend.map(q => ({ month: q.quarter, spend: q.spend, revenue: q.revenue }));
  }, [period]);

  // Proxy user data
  const proxyUserProjects = useMemo(() => {
    if (!proxyView) return [];
    return projects.filter(p => p.manager === proxyView.name);
  }, [proxyView]);

  const proxyUserChartData = useMemo(() => {
    if (!proxyView) return [];
    const userData = chartData.userMonthlySpend.find(u => u.name === proxyView.name);
    if (!userData) return chartData.performanceTrend;
    const months = ['Apr 2025','May 2025','Jun 2025','Jul 2025','Aug 2025','Sep 2025','Oct 2025','Nov 2025','Dec 2025','Jan 2026','Feb 2026','Mar 2026'];
    const keys = ['apr','may','jun','jul','aug','sep','oct','nov','dec','jan','feb','mar'] as const;
    return months.map((month, i) => {
      const spend = (userData as any)[keys[i]] * 100000;
      return { month, spend, revenue: spend * 3.8, leads: Math.round(spend / 380), roas: 3.8, cpa: 380 };
    });
  }, [proxyView]);

  // Proxy View
  if (proxyView) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="bg-primary/10 border border-primary/30 rounded-lg p-3 flex items-center justify-between">
          <p className="text-sm font-medium">Viewing report as <strong>{proxyView.name}</strong> ({proxyView.role})</p>
          <Button size="sm" variant="outline" onClick={() => setProxyView(null)}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Back to Team Reports
          </Button>
        </div>

        <GlassTabs
          tabs={[
            { key: 'report', label: 'My Report', icon: TrendingUp },
            { key: 'project', label: 'My Projects', icon: FolderKanban },
          ]}
          activeTab={proxyTab}
          onChange={setProxyTab}
        />

        {proxyTab === 'report' && (
          <div className="space-y-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold">Performance Metrics</h3>
                  <Select value={metricsFilter} onValueChange={setMetricsFilter}>
                    <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Metrics</SelectItem>
                      <SelectItem value="spend">Spend</SelectItem>
                      <SelectItem value="revenue">Revenue</SelectItem>
                      <SelectItem value="leads">Leads</SelectItem>
                      <SelectItem value="roas">ROAS</SelectItem>
                      <SelectItem value="cpa">CPA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <ResponsiveContainer width="100%" height={320}>
                  <ComposedChart data={proxyUserChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" angle={-45} textAnchor="end" height={60} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v: number) => `₹${(v/100000).toFixed(0)}L`} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                    <Legend />
                    {(metricsFilter === 'all' || metricsFilter === 'spend') && <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(var(--primary))" strokeWidth={2} name="Spend (₹)" dot={{ r: 3 }} />}
                    {(metricsFilter === 'all' || metricsFilter === 'revenue') && <Area yAxisId="left" type="monotone" dataKey="revenue" fill="hsl(var(--secondary) / 0.15)" stroke="hsl(var(--secondary))" strokeWidth={2} name="Revenue (₹)" />}
                    {(metricsFilter === 'all' || metricsFilter === 'leads') && <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(210, 80%, 55%)" strokeWidth={2} name="Leads" dot={{ r: 3 }} />}
                    {(metricsFilter === 'all' || metricsFilter === 'roas') && <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(var(--accent))" strokeWidth={2} name="ROAS" dot={{ r: 3 }} />}
                    {(metricsFilter === 'all' || metricsFilter === 'cpa') && <Line yAxisId="right" type="monotone" dataKey="cpa" stroke="hsl(var(--muted-foreground))" strokeWidth={2} strokeDasharray="5 5" name="CPA (₹)" dot={{ r: 2 }} />}
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <h3 className="font-display font-semibold mb-4">Performance Metrics Table (Project Level)</h3>
                <Table>
                  <TableHeader><TableRow>
                    <TableHead>Project Name</TableHead><TableHead className="text-right">Spend</TableHead><TableHead className="text-right">Revenue</TableHead><TableHead className="text-right">Leads</TableHead><TableHead className="text-right">ROAS</TableHead><TableHead className="text-right">CPA</TableHead>
                  </TableRow></TableHeader>
                  <TableBody>
                    {proxyUserProjects.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium text-primary">{p.name}</TableCell>
                        <TableCell className="text-right">{p.spend}</TableCell>
                        <TableCell className="text-right">{p.revenue}</TableCell>
                        <TableCell className="text-right">{p.leads.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{p.roas}</TableCell>
                        <TableCell className="text-right">{p.cpl}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 overflow-x-auto">
                <h3 className="font-display font-semibold mb-4">📅 Last 12 Months: Apr 2025 - Mar 2026</h3>
                <Table>
                  <TableHeader><TableRow>
                    <TableHead>Project Name</TableHead>
                    {['Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar'].map(m => <TableHead key={m} className="text-right text-xs">{m}</TableHead>)}
                    <TableHead className="text-right font-bold">Total (₹)</TableHead>
                  </TableRow></TableHeader>
                  <TableBody>
                    {proxyUserProjects.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium text-primary whitespace-nowrap">{p.name}</TableCell>
                        {Array.from({ length: 12 }).map((_, i) => (
                          <TableCell key={i} className="text-right text-xs">₹{((parseFloat(p.spend.replace(/[₹L]/g, '')) / 12) * (0.7 + Math.random() * 0.6)).toFixed(1)}L</TableCell>
                        ))}
                        <TableCell className="text-right font-bold text-primary">{p.spend}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}

        {proxyTab === 'project' && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <h3 className="font-display font-semibold text-primary">My Assigned Projects</h3>
                <Badge>{proxyUserProjects.length} Total Projects</Badge>
              </div>
              <Table>
                <TableHeader><TableRow>
                  <TableHead>Project Name</TableHead><TableHead>Client Name</TableHead><TableHead>Project Type</TableHead><TableHead>Country</TableHead><TableHead>Platforms</TableHead>
                </TableRow></TableHeader>
                <TableBody>
                  {proxyUserProjects.map(p => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell>{p.client}</TableCell>
                      <TableCell><Badge variant="secondary">{p.type}</Badge></TableCell>
                      <TableCell>📍 {p.country}</TableCell>
                      <TableCell>{p.platforms.join(', ')}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">User Reports</h1>
          <p className="text-sm text-muted-foreground">Performance breakdown by team member</p>
        </div>
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" />Export CSV</Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Select Users:</span>
            </div>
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
            {users.slice(0, 10).map(u => (
              <label key={u.id} className="flex items-center gap-1.5 text-sm cursor-pointer">
                <Checkbox checked={selectedUsers.length === 0 || selectedUsers.includes(u.id)} onCheckedChange={() => toggleUser(u.id)} />
                <span>{u.name}</span>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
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

      {/* Chart */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Performance Trend — {period === 'monthly' ? '12 Months' : 'Quarterly'}</h3>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" angle={-30} textAnchor="end" height={50} />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Legend />
              <Area type="monotone" dataKey="spend" fill="hsl(var(--primary) / 0.15)" stroke="hsl(var(--primary))" strokeWidth={2} name="Spend (₹L)" />
              <Line type="monotone" dataKey="revenue" stroke="hsl(var(--secondary))" strokeWidth={2} name="Revenue (₹L)" dot={{ r: 3 }} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* User Table */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-4">Team Leaderboard</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Team Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Projects</TableHead>
                <TableHead>Spend</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>ROAS</TableHead>
                <TableHead>CPA</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((u, i) => {
                const uData = chartData.userMonthlySpend.find(d => d.name === u.name);
                const spend = uData?.total || u.projects * 5;
                const revenue = spend * 3.8;
                const leads = Math.round(spend * 1000 / 380);
                const rank = i === 0 ? '🏆' : i === 1 ? '🥈' : i === 2 ? '🥉' : String(i + 1);
                return (
                  <TableRow key={u.id}>
                    <TableCell className="text-lg">{rank}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{u.avatar}</div>
                        <span className="font-medium">{u.name}</span>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant="outline">{u.role}</Badge></TableCell>
                    <TableCell>{u.projects}</TableCell>
                    <TableCell className="font-semibold">₹{spend.toFixed(1)}L</TableCell>
                    <TableCell>₹{revenue.toFixed(1)}L</TableCell>
                    <TableCell>{leads.toLocaleString()}</TableCell>
                    <TableCell className="font-semibold">3.8x</TableCell>
                    <TableCell>₹380</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setProxyView(u); setProxyTab('report'); }}>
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
    </div>
  );
};

export default TeamReports;
