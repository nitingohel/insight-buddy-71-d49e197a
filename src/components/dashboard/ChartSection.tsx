import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bar, CartesianGrid, ComposedChart, Area, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BarChart3, Filter, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { chartData, platformChartData, projectChartData } from '@/data/mockData';
import InteractiveLegend, { useHiddenSeries } from '@/components/shared/InteractiveLegend';
import ScrollableChartTooltip from '@/components/dashboard/ScrollableChartTooltip';

interface ChartSectionProps {
  activeTab: 'users' | 'platforms' | 'projects';
}

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
  'hsl(var(--chart-6))',
  'hsl(var(--chart-7))',
  'hsl(var(--chart-8))',
];

const SOFT_COLORS = [
  'hsl(var(--chart-1-soft))',
  'hsl(var(--chart-2-soft))',
  'hsl(var(--chart-3-soft))',
  'hsl(var(--chart-4-soft))',
  'hsl(var(--chart-5-soft))',
  'hsl(var(--chart-6-soft))',
  'hsl(var(--chart-7-soft))',
  'hsl(var(--chart-8-soft))',
];

const months = ['apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec', 'jan', 'feb', 'mar'] as const;
const monthLabels = ['Apr 2025', 'May 2025', 'Jun 2025', 'Jul 2025', 'Aug 2025', 'Sep 2025', 'Oct 2025', 'Nov 2025', 'Dec 2025', 'Jan 2026', 'Feb 2026', 'Mar 2026'];
const quarterBuckets = [
  { label: 'Q1 (Apr-Jun 2025)', keys: ['apr', 'may', 'jun'] as const },
  { label: 'Q2 (Jul-Sep 2025)', keys: ['jul', 'aug', 'sep'] as const },
  { label: 'Q3 (Oct-Dec 2025)', keys: ['oct', 'nov', 'dec'] as const },
  { label: 'Q4 (Jan-Mar 2026)', keys: ['jan', 'feb', 'mar'] as const },
];

const ChartSection = ({ activeTab }: ChartSectionProps) => {
  const navigate = useNavigate();
  const [chartView, setChartView] = useState<'monthly' | 'quarterly'>('monthly');
  const { hiddenSeries, toggleSeries } = useHiddenSeries();

  const handleFilterClick = () => {
    if (activeTab === 'users') navigate('/reports/team');
    else if (activeTab === 'platforms') navigate('/reports/platform');
    else navigate('/reports/project');
  };

  const usersQuarterlyGrouped = useMemo(
    () =>
      quarterBuckets.map((quarter) => {
        const entry: Record<string, string | number> = { quarter: quarter.label };
        let total = 0;

        chartData.userMonthlySpend.forEach((user) => {
          const value = quarter.keys.reduce((sum, key) => sum + (user[key] as number), 0);
          entry[user.name] = Number(value.toFixed(2));
          total += value;
        });

        entry.total = Number(total.toFixed(2));
        return entry;
      }),
    []
  );

  const platformsQuarterlyGrouped = useMemo(
    () =>
      quarterBuckets.map((quarter) => {
        const entry: Record<string, string | number> = { quarter: quarter.label };
        let total = 0;

        platformChartData.platformMonthlyDetails.forEach((platform) => {
          const value = quarter.keys.reduce((sum, key) => sum + (platform[key] as number), 0);
          entry[platform.name] = Number(value.toFixed(2));
          total += value;
        });

        entry.total = Number(total.toFixed(2));
        return entry;
      }),
    []
  );

  const projectsQuarterlyGrouped = useMemo(
    () =>
      quarterBuckets.map((quarter) => {
        const entry: Record<string, string | number> = { quarter: quarter.label };
        let total = 0;

        projectChartData.projectMonthlyDetails.forEach((project) => {
          const valueInLakhs = quarter.keys.reduce((sum, key) => sum + (project[key] as number), 0) / 100000;
          entry[project.name] = Number(valueInLakhs.toFixed(2));
          total += valueInLakhs;
        });

        entry.total = Number(total.toFixed(2));
        return entry;
      }),
    []
  );

  const usersMonthlyAgg = useMemo(
    () =>
      monthLabels.map((label, index) => {
        const key = months[index];
        let totalSpend = 0;
        chartData.userMonthlySpend.forEach((user) => {
          totalSpend += user[key] as number;
        });
        const performance = chartData.performanceTrend[index];

        return {
          month: label,
          spend: Number(totalSpend.toFixed(2)),
          revenue: performance.revenue,
          leads: performance.leads,
          roas: performance.roas,
          cpa: performance.cpa,
        };
      }),
    []
  );

  const platformsMonthlyAgg = useMemo(
    () =>
      monthLabels.map((label, index) => {
        const key = months[index];
        const entry: Record<string, string | number> = { month: label };
        let total = 0;

        platformChartData.platformMonthlyDetails.forEach((platform) => {
          entry[platform.name] = platform[key] as number;
          total += platform[key] as number;
        });

        entry.total = Number(total.toFixed(2));
        return entry;
      }),
    []
  );

  const projectsMonthlyAgg = useMemo(
    () =>
      monthLabels.map((label, index) => {
        const key = months[index];
        let totalSpend = 0;

        projectChartData.projectMonthlyDetails.forEach((project) => {
          totalSpend += (project[key] as number) / 100000;
        });

        const performance = projectChartData.performanceTrend[index];

        return {
          month: label,
          spend: Number(totalSpend.toFixed(2)),
          revenue: performance.revenue,
          leads: performance.leads,
          roas: performance.roas,
        };
      }),
    []
  );

  const userNames = chartData.userMonthlySpend.map((user) => user.name);
  const platformNames = platformChartData.platformMonthlyDetails.map((platform) => platform.name);
  const projectNames = projectChartData.projectMonthlyDetails.map((project) => project.name);

  const tooltipStyle = {
    background: 'hsl(var(--card))',
    border: '1px solid hsl(var(--border))',
    borderRadius: 12,
    boxShadow: '0 8px 32px hsl(var(--foreground) / 0.1)',
    zIndex: 40,
  };

  const formatCurrency = (value: number) => `₹${value.toLocaleString('en-IN')}L`;

  const renderUsersMonthly = () => (
    <div className="overflow-hidden">
      <h4 className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <TrendingUp className="h-4 w-4" />
        Performance Metrics (All Platforms & Projects)
      </h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={usersMonthlyAgg}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <Tooltip
            wrapperStyle={{ zIndex: 50 }}
            contentStyle={tooltipStyle}
            formatter={(value: number, name: string) => {
              if (name.includes('Spend') || name.includes('Revenue') || name.includes('CPA')) return [formatCurrency(value), name];
              if (name.includes('Leads')) return [value.toLocaleString('en-IN'), name];
              return [value, name];
            }}
          />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(var(--metric-spend))" strokeWidth={2} dot={{ r: 3 }} name="Spend (₹)" hide={hiddenSeries.has('Spend (₹)')} />
          <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(var(--metric-revenue))" fill="hsl(var(--metric-revenue) / 0.15)" strokeWidth={2} name="Revenue (₹)" hide={hiddenSeries.has('Revenue (₹)')} />
          <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(var(--metric-leads))" strokeWidth={2} dot={{ r: 3 }} name="Leads/Conversion" hide={hiddenSeries.has('Leads/Conversion')} />
          <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(var(--metric-roas))" strokeWidth={2} dot={{ r: 3 }} name="ROAS Ratio" hide={hiddenSeries.has('ROAS Ratio')} />
          <Line yAxisId="left" type="monotone" dataKey="cpa" stroke="hsl(var(--metric-cpa))" strokeWidth={1.5} strokeDasharray="5 5" dot={{ r: 2 }} name="CPA (₹)" hide={hiddenSeries.has('CPA (₹)')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderPlatformsMonthly = () => (
    <div className="overflow-hidden">
      <h4 className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <TrendingUp className="h-4 w-4" />
        Performance Metrics (All Platforms & Projects)
      </h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={platformsMonthlyAgg}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <Tooltip wrapperStyle={{ zIndex: 50 }} contentStyle={tooltipStyle} formatter={(value: number, name: string) => [formatCurrency(value), name]} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {platformNames.map((name, index) => (
            <Area
              key={name}
              yAxisId="left"
              type="monotone"
              dataKey={name}
              stroke={COLORS[index % COLORS.length]}
              fill={SOFT_COLORS[index % SOFT_COLORS.length]}
              fillOpacity={0.25}
              strokeWidth={2}
              name={name}
              hide={hiddenSeries.has(name)}
            />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} strokeDasharray="5 5" name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderProjectsMonthly = () => (
    <div className="overflow-hidden">
      <h4 className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <TrendingUp className="h-4 w-4" />
        Performance Metrics (All Platforms & Projects)
      </h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={projectsMonthlyAgg}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <Tooltip
            wrapperStyle={{ zIndex: 50 }}
            contentStyle={tooltipStyle}
            formatter={(value: number, name: string) => {
              if (name.includes('Spend') || name.includes('Revenue')) return [formatCurrency(value), name];
              if (name.includes('Leads')) return [value.toLocaleString('en-IN'), name];
              return [value, name];
            }}
          />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(var(--metric-spend))" strokeWidth={2} dot={{ r: 3 }} name="Spend (₹)" hide={hiddenSeries.has('Spend (₹)')} />
          <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(var(--metric-revenue))" fill="hsl(var(--metric-revenue) / 0.15)" strokeWidth={2} name="Revenue (₹)" hide={hiddenSeries.has('Revenue (₹)')} />
          <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(var(--metric-leads))" strokeWidth={2} dot={{ r: 3 }} name="Leads/Conversion" hide={hiddenSeries.has('Leads/Conversion')} />
          <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(var(--metric-roas))" strokeWidth={2} dot={{ r: 3 }} name="ROAS Ratio" hide={hiddenSeries.has('ROAS Ratio')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderUsersQuarterly = () => (
    <div className="overflow-hidden">
      <h4 className="mb-4 text-sm font-medium text-muted-foreground">Quarterly Team Spend Distribution</h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={usersQuarterlyGrouped}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <Tooltip content={<ScrollableChartTooltip valueFormatter={(value) => formatCurrency(value)} />} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {userNames.map((name, index) => (
            <Bar
              key={name}
              yAxisId="left"
              dataKey={name}
              fill={SOFT_COLORS[index % SOFT_COLORS.length]}
              fillOpacity={0.55}
              stroke={COLORS[index % COLORS.length]}
              strokeWidth={1}
              radius={[4, 4, 0, 0]}
              hide={hiddenSeries.has(name)}
            />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderPlatformsQuarterly = () => (
    <div className="overflow-hidden">
      <h4 className="mb-4 text-sm font-medium text-muted-foreground">Quarterly Platform Spend Distribution</h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={platformsQuarterlyGrouped}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <Tooltip content={<ScrollableChartTooltip valueFormatter={(value) => formatCurrency(value)} />} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {platformNames.map((name, index) => (
            <Bar
              key={name}
              yAxisId="left"
              dataKey={name}
              fill={SOFT_COLORS[index % SOFT_COLORS.length]}
              fillOpacity={0.55}
              stroke={COLORS[index % COLORS.length]}
              strokeWidth={1}
              radius={[4, 4, 0, 0]}
              hide={hiddenSeries.has(name)}
            />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderProjectsQuarterly = () => (
    <div className="overflow-hidden">
      <h4 className="mb-4 text-sm font-medium text-muted-foreground">Quarterly Project Spend Distribution</h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={projectsQuarterlyGrouped}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(value) => `₹${value}L`} />
          <Tooltip content={<ScrollableChartTooltip valueFormatter={(value) => formatCurrency(value)} />} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {projectNames.map((name, index) => (
            <Bar
              key={name}
              yAxisId="left"
              dataKey={name}
              fill={SOFT_COLORS[index % SOFT_COLORS.length]}
              fillOpacity={0.55}
              stroke={COLORS[index % COLORS.length]}
              strokeWidth={1}
              radius={[4, 4, 0, 0]}
              hide={hiddenSeries.has(name)}
            />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderChart = () => {
    if (activeTab === 'users') return chartView === 'monthly' ? renderUsersMonthly() : renderUsersQuarterly();
    if (activeTab === 'platforms') return chartView === 'monthly' ? renderPlatformsMonthly() : renderPlatformsQuarterly();
    return chartView === 'monthly' ? renderProjectsMonthly() : renderProjectsQuarterly();
  };

  const getTitle = () => {
    if (activeTab === 'users') return 'User Reports - 2026';
    if (activeTab === 'platforms') return 'Platform Reports - 2026';
    return 'Project Reports - 2026';
  };

  return (
    <Card className="border-border/50">
      <CardContent className="p-6">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="text-lg font-display font-semibold">{getTitle()}</h3>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" variant={chartView === 'monthly' ? 'default' : 'outline'} onClick={() => setChartView('monthly')} className="gap-1.5 rounded-xl">
              <TrendingUp className="h-4 w-4" />
              Monthly Performance Graph
            </Button>
            <Button size="sm" variant={chartView === 'quarterly' ? 'default' : 'outline'} onClick={() => setChartView('quarterly')} className="gap-1.5 rounded-xl">
              <BarChart3 className="h-4 w-4" />
              Quarterly Team Spend
            </Button>
            <Button size="sm" variant="outline" onClick={handleFilterClick} className="gap-1.5 rounded-xl">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        {renderChart()}
      </CardContent>
    </Card>
  );
};

export default ChartSection;
