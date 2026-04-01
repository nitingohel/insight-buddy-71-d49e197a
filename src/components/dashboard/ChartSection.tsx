import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { chartData, platformChartData, projectChartData } from '@/data/mockData';
import { BarChart3, TrendingUp, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, ComposedChart, Area
} from 'recharts';

interface ChartSectionProps {
  activeTab: 'users' | 'platforms' | 'projects';
}

const ChartSection = ({ activeTab }: ChartSectionProps) => {
  const navigate = useNavigate();
  const [chartView, setChartView] = useState<'monthly' | 'quarterly'>('monthly');

  const handleFilterClick = () => {
    if (activeTab === 'users') navigate('/reports/team');
    else if (activeTab === 'platforms') navigate('/reports/platform');
    else navigate('/reports/project');
  };

  const getChartTitle = () => {
    if (activeTab === 'users') return 'Team Reports - 2026';
    if (activeTab === 'platforms') return 'Platform Reports - 2026';
    return 'Project Reports - 2026';
  };

  // ===== USERS TAB CHARTS =====
  const renderUsersMonthly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" />
        Team Performance Metrics (All Platforms & Projects)
      </h4>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={chartData.performanceTrend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Amount (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Leads / ROAS', angle: 90, position: 'insideRight', style: { fontSize: 11 } }} />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12, boxShadow: '0 8px 32px hsl(var(--foreground) / 0.1)' }} />
          <Legend />
          <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(0, 70%, 55%)" strokeWidth={2} dot={{ r: 3 }} name="Spend (₹L)" />
          <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(142, 60%, 45%)" fill="hsl(142, 60%, 45% / 0.1)" strokeWidth={2} name="Revenue (₹L)" />
          <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(210, 80%, 55%)" strokeWidth={2} dot={{ r: 3 }} name="Leads/Conversion" />
          <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(45, 90%, 50%)" strokeWidth={2} dot={{ r: 3 }} name="ROAS Ratio" />
          <Line yAxisId="left" type="monotone" dataKey="cpa" stroke="hsl(0, 0%, 60%)" strokeWidth={1.5} strokeDasharray="5 5" dot={{ r: 2 }} name="CPA (₹)" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderUsersQuarterly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4">Quarterly Team Spend Distribution</h4>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={chartData.quarterlySpend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Spend (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Total (₹L)', angle: 90, position: 'insideRight', style: { fontSize: 11 } }} />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
          <Legend />
          <Bar yAxisId="left" dataKey="spend" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Spend (₹L)" />
          <Bar yAxisId="left" dataKey="revenue" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Revenue (₹L)" />
          <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="hsl(var(--foreground))" strokeWidth={2} dot={{ r: 4 }} name="Total Trend" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  // ===== PLATFORMS TAB CHARTS =====
  const renderPlatformsMonthly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" />
        Platform-wise Monthly Spend Trend
      </h4>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={platformChartData.performanceTrend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Spend (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
          <Legend />
          <Area type="monotone" dataKey="google" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1) / 0.1)" strokeWidth={2} name="Google Ads" />
          <Area type="monotone" dataKey="meta" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2) / 0.1)" strokeWidth={2} name="Meta Ads" />
          <Line type="monotone" dataKey="bing" stroke="hsl(var(--chart-3))" strokeWidth={2} dot={{ r: 3 }} name="Bing Ads" />
          <Line type="monotone" dataKey="linkedin" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={{ r: 3 }} name="LinkedIn Ads" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderPlatformsQuarterly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4">Quarterly Platform Spend Comparison</h4>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart data={platformChartData.quarterlySpend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Spend (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
          <Legend />
          <Bar dataKey="google" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="Google Ads" />
          <Bar dataKey="meta" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} name="Meta Ads" />
          <Bar dataKey="bing" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} name="Bing Ads" />
          <Bar dataKey="linkedin" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} name="LinkedIn Ads" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  // ===== PROJECTS TAB CHARTS =====
  const renderProjectsMonthly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" />
        Project Spend vs Revenue Trend
      </h4>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={projectChartData.performanceTrend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Amount (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Leads / ROAS', angle: 90, position: 'insideRight', style: { fontSize: 11 } }} />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
          <Legend />
          <Bar yAxisId="left" dataKey="spend" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Spend (₹L)" />
          <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(142, 60%, 45%)" fill="hsl(142, 60%, 45% / 0.1)" strokeWidth={2} name="Revenue (₹L)" />
          <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(210, 80%, 55%)" strokeWidth={2} dot={{ r: 3 }} name="Leads" />
          <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(45, 90%, 50%)" strokeWidth={2} dot={{ r: 3 }} name="ROAS" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderProjectsQuarterly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4">Quarterly Project Spend vs Revenue</h4>
      <ResponsiveContainer width="100%" height={380}>
        <ComposedChart data={projectChartData.quarterlySpend}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Amount (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
          <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: 12 }} />
          <Legend />
          <Bar dataKey="spend" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Spend (₹L)" />
          <Bar dataKey="revenue" fill="hsl(142, 60%, 45%)" radius={[4, 4, 0, 0]} name="Revenue (₹L)" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  // ===== DATA TABLES =====
  const renderUsersTable = () => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 font-semibold">Team Name</th>
            {chartData.performanceTrend.map(d => (
              <th key={d.month} className="text-right py-2 px-2 font-medium text-xs">{d.month.split(' ')[0]}</th>
            ))}
            <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
          </tr>
        </thead>
        <tbody>
          {chartData.userMonthlySpend.map((user) => (
            <tr key={user.name} className="border-b border-border/50 hover:bg-muted/30">
              <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{user.name}</td>
              <td className="text-right py-2 px-2 text-xs">{user.apr}</td>
              <td className="text-right py-2 px-2 text-xs">{user.may}</td>
              <td className="text-right py-2 px-2 text-xs">{user.jun}</td>
              <td className="text-right py-2 px-2 text-xs">{user.jul}</td>
              <td className="text-right py-2 px-2 text-xs">{user.aug}</td>
              <td className="text-right py-2 px-2 text-xs">{user.sep}</td>
              <td className="text-right py-2 px-2 text-xs">{user.oct}</td>
              <td className="text-right py-2 px-2 text-xs">{user.nov}</td>
              <td className="text-right py-2 px-2 text-xs">{user.dec}</td>
              <td className="text-right py-2 px-2 text-xs">{user.jan}</td>
              <td className="text-right py-2 px-2 text-xs">{user.feb}</td>
              <td className="text-right py-2 px-2 text-xs">{user.mar}</td>
              <td className="text-right py-2 px-3 font-bold text-primary">{user.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderUsersQuarterlyTable = () => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 font-semibold">Team Name</th>
            {chartData.quarterlySpend.map(d => (
              <th key={d.quarter} className="text-right py-2 px-3 font-medium text-xs">{d.quarter}</th>
            ))}
            <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
          </tr>
        </thead>
        <tbody>
          {chartData.quarterlyUserSpend.map((user) => (
            <tr key={user.name} className="border-b border-border/50 hover:bg-muted/30">
              <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{user.name}</td>
              <td className="text-right py-2 px-3 text-xs">{user.q1.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{user.q2.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{user.q3.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{user.q4.toFixed(2)}</td>
              <td className="text-right py-2 px-3 font-bold text-primary">{user.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderPlatformsTable = () => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 font-semibold">Platform</th>
            {platformChartData.performanceTrend.map(d => (
              <th key={d.month} className="text-right py-2 px-2 font-medium text-xs">{d.month.split(' ')[0]}</th>
            ))}
            <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
          </tr>
        </thead>
        <tbody>
          {platformChartData.platformMonthlyDetails.map((p) => (
            <tr key={p.name} className="border-b border-border/50 hover:bg-muted/30">
              <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{p.name}</td>
              <td className="text-right py-2 px-2 text-xs">{p.apr}</td>
              <td className="text-right py-2 px-2 text-xs">{p.may}</td>
              <td className="text-right py-2 px-2 text-xs">{p.jun}</td>
              <td className="text-right py-2 px-2 text-xs">{p.jul}</td>
              <td className="text-right py-2 px-2 text-xs">{p.aug}</td>
              <td className="text-right py-2 px-2 text-xs">{p.sep}</td>
              <td className="text-right py-2 px-2 text-xs">{p.oct}</td>
              <td className="text-right py-2 px-2 text-xs">{p.nov}</td>
              <td className="text-right py-2 px-2 text-xs">{p.dec}</td>
              <td className="text-right py-2 px-2 text-xs">{p.jan}</td>
              <td className="text-right py-2 px-2 text-xs">{p.feb}</td>
              <td className="text-right py-2 px-2 text-xs">{p.mar}</td>
              <td className="text-right py-2 px-3 font-bold text-primary">{p.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderPlatformsQuarterlyTable = () => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 font-semibold">Platform</th>
            {platformChartData.quarterlySpend.map(d => (
              <th key={d.quarter} className="text-right py-2 px-3 font-medium text-xs">{d.quarter}</th>
            ))}
            <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
          </tr>
        </thead>
        <tbody>
          {platformChartData.quarterlyPlatformSpend.map((p) => (
            <tr key={p.name} className="border-b border-border/50 hover:bg-muted/30">
              <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{p.name}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q1.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q2.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q3.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q4.toFixed(2)}</td>
              <td className="text-right py-2 px-3 font-bold text-primary">{p.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderProjectsTable = () => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 font-semibold">Project</th>
            {projectChartData.performanceTrend.map(d => (
              <th key={d.month} className="text-right py-2 px-2 font-medium text-xs">{d.month.split(' ')[0]}</th>
            ))}
            <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
          </tr>
        </thead>
        <tbody>
          {projectChartData.projectMonthlyDetails.map((p) => (
            <tr key={p.name} className="border-b border-border/50 hover:bg-muted/30">
              <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{p.name}</td>
              <td className="text-right py-2 px-2 text-xs">{p.apr}</td>
              <td className="text-right py-2 px-2 text-xs">{p.may}</td>
              <td className="text-right py-2 px-2 text-xs">{p.jun}</td>
              <td className="text-right py-2 px-2 text-xs">{p.jul}</td>
              <td className="text-right py-2 px-2 text-xs">{p.aug}</td>
              <td className="text-right py-2 px-2 text-xs">{p.sep}</td>
              <td className="text-right py-2 px-2 text-xs">{p.oct}</td>
              <td className="text-right py-2 px-2 text-xs">{p.nov}</td>
              <td className="text-right py-2 px-2 text-xs">{p.dec}</td>
              <td className="text-right py-2 px-2 text-xs">{p.jan}</td>
              <td className="text-right py-2 px-2 text-xs">{p.feb}</td>
              <td className="text-right py-2 px-2 text-xs">{p.mar}</td>
              <td className="text-right py-2 px-3 font-bold text-primary">{p.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderProjectsQuarterlyTable = () => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 px-3 font-semibold">Project</th>
            {projectChartData.quarterlySpend.map(d => (
              <th key={d.quarter} className="text-right py-2 px-3 font-medium text-xs">{d.quarter}</th>
            ))}
            <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
          </tr>
        </thead>
        <tbody>
          {projectChartData.quarterlyProjectSpend.map((p) => (
            <tr key={p.name} className="border-b border-border/50 hover:bg-muted/30">
              <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{p.name}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q1.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q2.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q3.toFixed(2)}</td>
              <td className="text-right py-2 px-3 text-xs">{p.q4.toFixed(2)}</td>
              <td className="text-right py-2 px-3 font-bold text-primary">{p.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderChart = () => {
    if (activeTab === 'users') return chartView === 'monthly' ? renderUsersMonthly() : renderUsersQuarterly();
    if (activeTab === 'platforms') return chartView === 'monthly' ? renderPlatformsMonthly() : renderPlatformsQuarterly();
    return chartView === 'monthly' ? renderProjectsMonthly() : renderProjectsQuarterly();
  };

  const renderTable = () => {
    if (activeTab === 'users') return chartView === 'monthly' ? renderUsersTable() : renderUsersQuarterlyTable();
    if (activeTab === 'platforms') return chartView === 'monthly' ? renderPlatformsTable() : renderPlatformsQuarterlyTable();
    return chartView === 'monthly' ? renderProjectsTable() : renderProjectsQuarterlyTable();
  };

  const getMonthlyLabel = () => {
    if (activeTab === 'users') return 'Monthly Performance Graph';
    if (activeTab === 'platforms') return 'Monthly Platform Spend';
    return 'Monthly Project Spend';
  };

  const getQuarterlyLabel = () => {
    if (activeTab === 'users') return 'Quarterly Team Spend';
    if (activeTab === 'platforms') return 'Quarterly Platform Spend';
    return 'Quarterly Project Spend';
  };

  return (
    <Card className="border-border/50">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h3 className="font-display font-semibold text-lg">{getChartTitle()}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="sm" variant={chartView === 'monthly' ? 'default' : 'outline'} onClick={() => setChartView('monthly')} className="gap-1.5">
              <TrendingUp className="w-4 h-4" />
              {getMonthlyLabel()}
            </Button>
            <Button size="sm" variant={chartView === 'quarterly' ? 'default' : 'outline'} onClick={() => setChartView('quarterly')} className="gap-1.5">
              <BarChart3 className="w-4 h-4" />
              {getQuarterlyLabel()}
            </Button>
            <Button size="sm" variant="outline" onClick={handleFilterClick} className="gap-1.5">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>
        </div>

        {renderChart()}
        {renderTable()}
      </CardContent>
    </Card>
  );
};

export default ChartSection;
