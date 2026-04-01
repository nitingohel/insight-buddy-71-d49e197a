import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { chartData } from '@/data/mockData';
import { BarChart3, TrendingUp, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, ComposedChart, Area
} from 'recharts';
import { cn } from '@/lib/utils';

interface ChartSectionProps {
  activeTab: 'users' | 'platforms' | 'projects';
}

const TEAM_COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(22, 80%, 53%)',
];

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

  return (
    <Card className="border-border/50">
      <CardContent className="p-6">
        {/* Header with buttons */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h3 className="font-display font-semibold text-lg">{getChartTitle()}</h3>
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              size="sm"
              variant={chartView === 'monthly' ? 'default' : 'outline'}
              onClick={() => setChartView('monthly')}
              className="gap-1.5"
            >
              <TrendingUp className="w-4 h-4" />
              Monthly Performance Graph
            </Button>
            <Button
              size="sm"
              variant={chartView === 'quarterly' ? 'default' : 'outline'}
              onClick={() => setChartView('quarterly')}
              className="gap-1.5"
            >
              <BarChart3 className="w-4 h-4" />
              Quarterly Team Spend
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleFilterClick}
              className="gap-1.5"
            >
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>
        </div>

        {/* Chart */}
        {chartView === 'monthly' ? (
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Performance Metrics (All Platforms & Projects)
            </h4>
            <ResponsiveContainer width="100%" height={380}>
              <ComposedChart data={chartData.performanceTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Amount (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Leads / ROAS', angle: 90, position: 'insideRight', style: { fontSize: 11 } }} />
                <Tooltip
                  contentStyle={{
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: 12,
                    boxShadow: '0 8px 32px hsl(var(--foreground) / 0.1)',
                  }}
                />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(0, 70%, 55%)" strokeWidth={2} dot={{ r: 3 }} name="Spend (₹L)" />
                <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(142, 60%, 45%)" fill="hsl(142, 60%, 45% / 0.1)" strokeWidth={2} name="Revenue (₹L)" />
                <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(210, 80%, 55%)" strokeWidth={2} dot={{ r: 3 }} name="Leads/Conversion" />
                <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(45, 90%, 50%)" strokeWidth={2} dot={{ r: 3 }} name="ROAS Ratio" />
                <Line yAxisId="left" type="monotone" dataKey="cpa" stroke="hsl(0, 0%, 60%)" strokeWidth={1.5} strokeDasharray="5 5" dot={{ r: 2 }} name="CPA (₹)" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div>
            <h4 className="text-sm font-medium text-muted-foreground mb-4">Quarterly Team Spend Distribution</h4>
            <ResponsiveContainer width="100%" height={380}>
              <ComposedChart data={chartData.quarterlySpend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="quarter" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Spend (₹L)', angle: -90, position: 'insideLeft', style: { fontSize: 11 } }} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Total (₹L)', angle: 90, position: 'insideRight', style: { fontSize: 11 } }} />
                <Tooltip
                  contentStyle={{
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: 12,
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="spend" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Spend (₹L)" />
                <Bar yAxisId="left" dataKey="revenue" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} name="Revenue (₹L)" />
                <Line yAxisId="right" type="monotone" dataKey="revenue" stroke="hsl(var(--foreground))" strokeWidth={2} dot={{ r: 4 }} name="Total Trend" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Data table below chart */}
        {chartView === 'monthly' && (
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
                {chartData.userMonthlySpend.map((user, i) => (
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
        )}

        {chartView === 'quarterly' && (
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
        )}
      </CardContent>
    </Card>
  );
};

export default ChartSection;
