import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { users, chartData } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Eye, Download } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const teamLeaderboard = [
  { rank: '🏆', name: 'Amit Mehta', role: 'Acct Mgr', projects: 12, spend: '₹18.4L', leads: 4820, cpl: '₹381', roas: '4.2x', id: '2' },
  { rank: '🥈', name: 'Priya Sharma', role: 'Media Buyer', projects: 8, spend: '₹14.1L', leads: 3560, cpl: '₹396', roas: '3.9x', id: '3' },
  { rank: '🥉', name: 'Vikram Nair', role: 'Acct Mgr', projects: 9, spend: '₹10.8L', leads: 2940, cpl: '₹367', roas: '4.0x', id: '6' },
  { rank: '4', name: 'Karan Singh', role: 'Acct Mgr', projects: 10, spend: '₹8.2L', leads: 2100, cpl: '₹390', roas: '3.7x', id: '8' },
  { rank: '5', name: 'Ananya Patel', role: 'Media Buyer', projects: 5, spend: '₹5.6L', leads: 1420, cpl: '₹394', roas: '3.5x', id: '7' },
];

const TeamReports = () => {
  const [period, setPeriod] = useState('monthly');
  const [sortBy, setSortBy] = useState('spend');
  const { proxyLogin } = useAuth();

  const kpis = [
    { label: 'Team Members', value: '24' },
    { label: 'Total Spend', value: '₹48.2L' },
    { label: 'Revenue', value: '₹1.83Cr' },
    { label: 'Avg ROAS', value: '3.8x' },
    { label: 'Total Leads', value: '12,840' },
    { label: 'Active Users', value: '21' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Team Reports</h1>
          <p className="text-sm text-muted-foreground">Performance breakdown by team member</p>
        </div>
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" />Export</Button>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Monthly</SelectItem>
            <SelectItem value="quarterly">Quarterly</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[140px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="spend">Spend</SelectItem>
            <SelectItem value="revenue">Revenue</SelectItem>
            <SelectItem value="leads">Leads</SelectItem>
            <SelectItem value="roas">ROAS</SelectItem>
            <SelectItem value="cpa">CPA</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {kpis.map((k, i) => (
          <Card key={i}><CardContent className="p-4 text-center"><p className="text-xl font-display font-bold">{k.value}</p><p className="text-xs text-muted-foreground">{k.label}</p></CardContent></Card>
        ))}
      </div>

      {/* Chart */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Performance Trend — 6 Months</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData.performanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
              <Line type="monotone" dataKey="spend" stroke="hsl(var(--primary))" strokeWidth={2} name="Spend (₹L)" />
              <Line type="monotone" dataKey="revenue" stroke="hsl(var(--secondary))" strokeWidth={2} name="Revenue (₹L)" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Leaderboard */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold mb-4">Team Leaderboard — April 2026</h3>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Rank</TableHead>
                <TableHead>Team Member</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Projects</TableHead>
                <TableHead>Spend</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>CPL</TableHead>
                <TableHead>ROAS</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {teamLeaderboard.map((t, i) => (
                <TableRow key={i}>
                  <TableCell className="text-lg">{t.rank}</TableCell>
                  <TableCell className="font-medium">{t.name}</TableCell>
                  <TableCell><Badge variant="outline">{t.role}</Badge></TableCell>
                  <TableCell>{t.projects}</TableCell>
                  <TableCell className="font-semibold">{t.spend}</TableCell>
                  <TableCell>{t.leads.toLocaleString()}</TableCell>
                  <TableCell>{t.cpl}</TableCell>
                  <TableCell className="font-semibold">{t.roas}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => proxyLogin(t.id)}>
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

export default TeamReports;
