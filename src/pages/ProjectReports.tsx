import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { projects } from '@/data/mockData';
import { Download, Eye, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const projectChartData = projects.slice(0, 5).map(p => ({
  name: p.name.split(' ')[0],
  spend: parseFloat(p.spend.replace(/[₹L]/g, '')),
  revenue: parseFloat(p.revenue.replace(/[₹L]/g, '')),
}));

const ProjectReports = () => {
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState('all');
  const [sortBy, setSortBy] = useState('spend');
  const [view, setView] = useState<'table' | 'chart'>('table');

  const kpis = [
    { label: 'Total Spend', value: '₹48.2L' },
    { label: 'Revenue', value: '₹1.83Cr' },
    { label: 'Avg ROAS', value: '3.8x' },
    { label: 'Avg CPA', value: '₹375' },
    { label: 'Total Leads', value: '12,840' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Project Reports</h1>
          <p className="text-sm text-muted-foreground">All {projects.length} campaigns ranked by spend</p>
        </div>
        <Button variant="outline" size="sm"><Download className="w-4 h-4 mr-1" />Export PDF</Button>
      </div>

      <div className="flex gap-3">
        <Select value={selectedProject} onValueChange={setSelectedProject}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Select Project" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[130px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="spend">Spend</SelectItem>
            <SelectItem value="revenue">Revenue</SelectItem>
            <SelectItem value="leads">Leads</SelectItem>
            <SelectItem value="roas">ROAS</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {kpis.map((k, i) => (
          <Card key={i}><CardContent className="p-4 text-center"><p className="text-xl font-display font-bold">{k.value}</p><p className="text-xs text-muted-foreground">{k.label}</p></CardContent></Card>
        ))}
      </div>

      {/* View Toggle */}
      <div className="flex gap-2">
        <Button variant={view === 'chart' ? 'default' : 'outline'} size="sm" onClick={() => setView('chart')}><BarChart3 className="w-4 h-4 mr-1" />Chart View</Button>
        <Button variant={view === 'table' ? 'default' : 'outline'} size="sm" onClick={() => setView('table')}>Table View</Button>
      </div>

      {view === 'chart' ? (
        <Card>
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Top Projects by Spend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={projectChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 8 }} />
                <Bar dataKey="spend" fill="hsl(var(--primary))" name="Spend (₹L)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="revenue" fill="hsl(var(--secondary))" name="Revenue (₹L)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Spend</TableHead>
                  <TableHead>Leads</TableHead>
                  <TableHead>CPL</TableHead>
                  <TableHead>Revenue</TableHead>
                  <TableHead>ROAS</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {projects.map((p, i) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-bold">{i + 1}</TableCell>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-sm">{p.client}</TableCell>
                    <TableCell><Badge variant="outline" className="text-xs">{p.type}</Badge></TableCell>
                    <TableCell className="font-semibold">{p.spend}</TableCell>
                    <TableCell>{p.leads.toLocaleString()}</TableCell>
                    <TableCell>{p.cpl}</TableCell>
                    <TableCell>{p.revenue}</TableCell>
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
      )}
    </div>
  );
};

export default ProjectReports;
