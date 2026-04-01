import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { platforms, chartData } from '@/data/mockData';
import { Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['hsl(22, 80%, 53%)', 'hsl(177, 46%, 44%)', 'hsl(45, 100%, 53%)', 'hsl(192, 28%, 39%)'];

const platformDetails = [
  { name: 'Google Ads', projects: 28, spend: '₹22.4L', leads: 5920, cpl: '₹378', revenue: '₹94.7L', roas: '4.23x', share: '46%' },
  { name: 'Meta Ads', projects: 18, spend: '₹16.8L', leads: 4680, cpl: '₹359', revenue: '₹62.4L', roas: '3.71x', share: '35%' },
  { name: 'Bing Ads', projects: 6, spend: '₹5.9L', leads: 1540, cpl: '₹383', revenue: '₹16.5L', roas: '2.80x', share: '12%' },
  { name: 'LinkedIn Ads', projects: 4, spend: '₹3.1L', leads: 700, cpl: '₹443', revenue: '₹9.7L', roas: '3.13x', share: '7%' },
];

const budgetData = [
  { name: 'Google Ads', budget: 25, actual: 22.4 },
  { name: 'Meta Ads', budget: 18, actual: 16.8 },
  { name: 'Bing Ads', budget: 7, actual: 5.9 },
  { name: 'LinkedIn', budget: 4, actual: 3.1 },
];

const PlatformReports = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('all');

  const kpis = platforms.map(p => ({ label: p.name, spend: p.spendMTD, leads: p.name === 'Google Ads' ? '5,920' : p.name === 'Meta Ads' ? '4,680' : p.name === 'Bing Ads' ? '1,540' : '700', roas: p.avgROAS }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Platform Reports</h1>
          <p className="text-sm text-muted-foreground">Cross-platform performance comparison</p>
        </div>
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" />Export</Button>
      </div>

      <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
        <SelectTrigger className="w-[180px]"><SelectValue placeholder="Select Platform" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Platforms</SelectItem>
          {platforms.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}
        </SelectContent>
      </Select>

      {/* Platform KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {kpis.map((k, i) => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{platforms[i].icon}</div>
                <span className="text-xs text-muted-foreground">{k.label}</span>
              </div>
              <p className="text-lg font-display font-bold">{k.spend}</p>
              <div className="flex gap-3 text-xs text-muted-foreground mt-1">
                <span>{k.leads} leads</span><span>{k.roas} ROAS</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Budget Allocation</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={budgetData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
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
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={chartData.platformSpendShare} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, value }) => `${name} ${value}%`}>
                  {chartData.platformSpendShare.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <Card>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Platform</TableHead>
                <TableHead>Projects</TableHead>
                <TableHead>Spend</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>CPL</TableHead>
                <TableHead>Revenue</TableHead>
                <TableHead>ROAS</TableHead>
                <TableHead>Share %</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {platformDetails.map((p, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell>{p.projects}</TableCell>
                  <TableCell className="font-semibold">{p.spend}</TableCell>
                  <TableCell>{p.leads.toLocaleString()}</TableCell>
                  <TableCell>{p.cpl}</TableCell>
                  <TableCell>{p.revenue}</TableCell>
                  <TableCell className="font-semibold">{p.roas}</TableCell>
                  <TableCell><Badge variant="secondary">{p.share}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlatformReports;
