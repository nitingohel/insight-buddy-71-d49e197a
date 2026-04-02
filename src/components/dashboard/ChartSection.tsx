import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { chartData, platformChartData, projectChartData } from '@/data/mockData';
import { BarChart3, TrendingUp, Filter } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Legend, ComposedChart, Area
} from 'recharts';
import InteractiveLegend, { useHiddenSeries } from '@/components/shared/InteractiveLegend';

interface ChartSectionProps {
  activeTab: 'users' | 'platforms' | 'projects';
}

const COLORS = [
  'hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))',
  'hsl(var(--chart-5))', 'hsl(var(--chart-6))', 'hsl(var(--chart-7))', 'hsl(var(--chart-8))',
  'hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))',
];

const SOFT_COLORS = [
  'hsl(var(--chart-1-soft))', 'hsl(var(--chart-2-soft))', 'hsl(var(--chart-3-soft))', 'hsl(var(--chart-4-soft))',
  'hsl(var(--chart-5-soft))', 'hsl(var(--chart-6-soft))', 'hsl(var(--chart-7-soft))', 'hsl(var(--chart-8-soft))',
  'hsl(var(--chart-1-soft))', 'hsl(var(--chart-2-soft))', 'hsl(var(--chart-3-soft))', 'hsl(var(--chart-4-soft))',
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

  // ===== COMPUTED DATA FROM DETAIL ARRAYS =====
  const months = ['apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec', 'jan', 'feb', 'mar'] as const;
  const monthLabels = ['Apr 2025', 'May 2025', 'Jun 2025', 'Jul 2025', 'Aug 2025', 'Sep 2025', 'Oct 2025', 'Nov 2025', 'Dec 2025', 'Jan 2026', 'Feb 2026', 'Mar 2026'];

  // Build quarterly grouped data from detail arrays
  const usersQuarterlyGrouped = useMemo(() => {
    const quarters = [
      { label: 'Q1 (Apr-Jun 2025)', keys: ['apr', 'may', 'jun'] as const },
      { label: 'Q2 (Jul-Sep 2025)', keys: ['jul', 'aug', 'sep'] as const },
      { label: 'Q3 (Oct-Dec 2025)', keys: ['oct', 'nov', 'dec'] as const },
      { label: 'Q4 (Jan-Mar 2026)', keys: ['jan', 'feb', 'mar'] as const },
    ];
    return quarters.map(q => {
      const entry: Record<string, any> = { quarter: q.label };
      let total = 0;
      chartData.userMonthlySpend.forEach(u => {
        const val = q.keys.reduce((sum, k) => sum + (u[k] as number), 0);
        entry[u.name] = parseFloat(val.toFixed(2));
        total += val;
      });
      entry.total = parseFloat(total.toFixed(2));
      return entry;
    });
  }, []);

  const platformsQuarterlyGrouped = useMemo(() => {
    const quarters = [
      { label: 'Q1 (Apr-Jun 2025)', keys: ['apr', 'may', 'jun'] as const },
      { label: 'Q2 (Jul-Sep 2025)', keys: ['jul', 'aug', 'sep'] as const },
      { label: 'Q3 (Oct-Dec 2025)', keys: ['oct', 'nov', 'dec'] as const },
      { label: 'Q4 (Jan-Mar 2026)', keys: ['jan', 'feb', 'mar'] as const },
    ];
    return quarters.map(q => {
      const entry: Record<string, any> = { quarter: q.label };
      let total = 0;
      platformChartData.platformMonthlyDetails.forEach(p => {
        const val = q.keys.reduce((sum, k) => sum + (p[k] as number), 0);
        entry[p.name] = parseFloat(val.toFixed(2));
        total += val;
      });
      entry.total = parseFloat(total.toFixed(2));
      return entry;
    });
  }, []);

  const projectsQuarterlyGrouped = useMemo(() => {
    const quarters = [
      { label: 'Q1 (Apr-Jun 2025)', keys: ['apr', 'may', 'jun'] as const },
      { label: 'Q2 (Jul-Sep 2025)', keys: ['jul', 'aug', 'sep'] as const },
      { label: 'Q3 (Oct-Dec 2025)', keys: ['oct', 'nov', 'dec'] as const },
      { label: 'Q4 (Jan-Mar 2026)', keys: ['jan', 'feb', 'mar'] as const },
    ];
    return quarters.map(q => {
      const entry: Record<string, any> = { quarter: q.label };
      let total = 0;
      projectChartData.projectMonthlyDetails.forEach(p => {
        const val = q.keys.reduce((sum, k) => sum + (p[k] as number), 0);
        entry[p.name] = parseFloat(val.toFixed(2));
        total += val;
      });
      entry.total = parseFloat(total.toFixed(2));
      return entry;
    });
  }, []);

  // Monthly aggregated from detail arrays
  const usersMonthlyAgg = useMemo(() => {
    return monthLabels.map((label, i) => {
      const key = months[i];
      let totalSpend = 0;
      chartData.userMonthlySpend.forEach(u => { totalSpend += u[key] as number; });
      const perf = chartData.performanceTrend[i];
      return {
        month: label,
        spend: parseFloat(totalSpend.toFixed(2)),
        revenue: perf.revenue,
        leads: perf.leads,
        roas: perf.roas,
        cpa: perf.cpa,
      };
    });
  }, []);

  const platformsMonthlyAgg = useMemo(() => {
    return monthLabels.map((label, i) => {
      const key = months[i];
      const entry: Record<string, any> = { month: label };
      let total = 0;
      platformChartData.platformMonthlyDetails.forEach(p => {
        entry[p.name] = p[key];
        total += p[key] as number;
      });
      entry.total = parseFloat(total.toFixed(2));
      return entry;
    });
  }, []);

  const projectsMonthlyAgg = useMemo(() => {
    return monthLabels.map((label, i) => {
      const key = months[i];
      let totalSpend = 0;
      projectChartData.projectMonthlyDetails.forEach(p => { totalSpend += p[key] as number; });
      const perf = projectChartData.performanceTrend[i];
      return {
        month: label,
        spend: parseFloat(totalSpend.toFixed(2)),
        revenue: perf.revenue,
        leads: perf.leads,
        roas: perf.roas,
      };
    });
  }, []);

  const userNames = chartData.userMonthlySpend.map(u => u.name);
  const platformNames = platformChartData.platformMonthlyDetails.map(p => p.name);
  const projectNames = projectChartData.projectMonthlyDetails.map(p => p.name);

  // ===== TOOLTIP FORMATTER =====
  const tooltipStyle: React.CSSProperties = {
    background: 'hsl(var(--card))',
    border: '1px solid hsl(var(--border))',
    borderRadius: 12,
    boxShadow: '0 8px 32px hsl(var(--foreground) / 0.1)',
    zIndex: 50,
  };

  const formatCurrency = (val: number) => `₹${val.toLocaleString('en-IN')}L`;

  // ===== MONTHLY CHARTS =====
  const renderUsersMonthly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" />
        Performance Metrics (All Platforms & Projects)
      </h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={usersMonthlyAgg}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Amount (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 10 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" label={{ value: 'Leads / ROAS', angle: 90, position: 'insideRight', style: { fontSize: 10 } }} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val: any, name: string) => {
            if (name.includes('Spend') || name.includes('Revenue') || name.includes('CPA')) return [formatCurrency(val), name];
            if (name.includes('Leads')) return [val.toLocaleString('en-IN'), name];
            return [val, name];
          }} />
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
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" />
        Performance Metrics (All Platforms & Projects)
      </h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={platformsMonthlyAgg}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Amount (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 10 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val: any, name: string) => [formatCurrency(val), name]} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {platformNames.map((name, idx) => (
            <Area key={name} yAxisId="left" type="monotone" dataKey={name} stroke={COLORS[idx]} fill={SOFT_COLORS[idx]} fillOpacity={0.25} strokeWidth={2} name={name} hide={hiddenSeries.has(name)} />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} strokeDasharray="5 5" name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderProjectsMonthly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
        <TrendingUp className="w-4 h-4" />
        Performance Metrics (All Platforms & Projects)
      </h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={projectsMonthlyAgg}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Amount (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 10 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" />
          <Tooltip contentStyle={tooltipStyle} formatter={(val: any, name: string) => {
            if (name.includes('Spend') || name.includes('Revenue')) return [formatCurrency(val), name];
            if (name.includes('Leads')) return [val.toLocaleString('en-IN'), name];
            return [val, name];
          }} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(var(--metric-spend))" strokeWidth={2} dot={{ r: 3 }} name="Spend (₹)" hide={hiddenSeries.has('Spend (₹)')} />
          <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(var(--metric-revenue))" fill="hsl(var(--metric-revenue) / 0.15)" strokeWidth={2} name="Revenue (₹)" hide={hiddenSeries.has('Revenue (₹)')} />
          <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(var(--metric-leads))" strokeWidth={2} dot={{ r: 3 }} name="Leads/Conversion" hide={hiddenSeries.has('Leads/Conversion')} />
          <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(var(--metric-roas))" strokeWidth={2} dot={{ r: 3 }} name="ROAS Ratio" hide={hiddenSeries.has('ROAS Ratio')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  // ===== QUARTERLY CHARTS (grouped bars + total trend line) =====
  const renderUsersQuarterly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4">Quarterly Team Spend Distribution</h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={usersQuarterlyGrouped}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Individual Team Spend (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 9 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Total Spend (₹)', angle: 90, position: 'insideRight', style: { fontSize: 9 } }} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val: any, name: string) => [formatCurrency(val), name === 'total' ? 'Total' : name]} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {userNames.map((name, idx) => (
            <Bar key={name} yAxisId="left" dataKey={name} fill={SOFT_COLORS[idx % SOFT_COLORS.length]} fillOpacity={0.55} stroke={COLORS[idx % COLORS.length]} strokeWidth={1} radius={[4, 4, 0, 0]} hide={hiddenSeries.has(name)} />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderPlatformsQuarterly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4">Quarterly Platform Spend Distribution</h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={platformsQuarterlyGrouped}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Individual Platform Spend (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 9 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Total Spend (₹)', angle: 90, position: 'insideRight', style: { fontSize: 9 } }} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val: any, name: string) => [formatCurrency(val), name === 'total' ? 'Total' : name]} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {platformNames.map((name, idx) => (
            <Bar key={name} yAxisId="left" dataKey={name} fill={SOFT_COLORS[idx % SOFT_COLORS.length]} fillOpacity={0.55} stroke={COLORS[idx % COLORS.length]} strokeWidth={1} radius={[4, 4, 0, 0]} hide={hiddenSeries.has(name)} />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  const renderProjectsQuarterly = () => (
    <div>
      <h4 className="text-sm font-medium text-muted-foreground mb-4">Quarterly Project Spend Distribution</h4>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={projectsQuarterlyGrouped}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="quarter" tick={{ fontSize: 9 }} stroke="hsl(var(--muted-foreground))" />
          <YAxis yAxisId="left" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Individual Project Spend (₹)', angle: -90, position: 'insideLeft', style: { fontSize: 9 } }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} label={{ value: 'Total Spend (₹)', angle: 90, position: 'insideRight', style: { fontSize: 9 } }} />
          <Tooltip contentStyle={tooltipStyle} formatter={(val: any, name: string) => [formatCurrency(val), name === 'total' ? 'Total' : name]} />
          <Legend content={<InteractiveLegend hiddenSeries={hiddenSeries} onToggle={toggleSeries} />} />
          {projectNames.map((name, idx) => (
            <Bar key={name} yAxisId="left" dataKey={name} fill={SOFT_COLORS[idx % SOFT_COLORS.length]} fillOpacity={0.55} stroke={COLORS[idx % COLORS.length]} strokeWidth={1} radius={[4, 4, 0, 0]} hide={hiddenSeries.has(name)} />
          ))}
          <Line yAxisId="right" type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ r: 4 }} name="Total" hide={hiddenSeries.has('Total')} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );

  // ===== DATA TABLES (computed from detail arrays) =====
  const renderDetailTable = (
    label: string,
    details: Array<Record<string, any>>,
    isQuarterly: boolean
  ) => {
    if (isQuarterly) {
      const quarters = ['Q1 (Apr-Jun 2025)', 'Q2 (Jul-Sep 2025)', 'Q3 (Oct-Dec 2025)', 'Q4 (Jan-Mar 2026)'];
      const qKeys = [['apr', 'may', 'jun'], ['jul', 'aug', 'sep'], ['oct', 'nov', 'dec'], ['jan', 'feb', 'mar']];
      return (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-semibold">{label}</th>
                {quarters.map(q => <th key={q} className="text-right py-2 px-3 font-medium text-xs">{q}</th>)}
                <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
              </tr>
            </thead>
            <tbody>
              {details.map(item => (
                <tr key={item.name} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{item.name}</td>
                  {qKeys.map((keys, qi) => {
                    const val = keys.reduce((s: number, k: string) => s + (item[k] as number || 0), 0);
                    return <td key={qi} className="text-right py-2 px-3 text-xs">{val.toFixed(2)}</td>;
                  })}
                  <td className="text-right py-2 px-3 font-bold text-primary">{item.total.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    return (
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-2 px-3 font-semibold">{label}</th>
              {monthLabels.map(m => <th key={m} className="text-right py-2 px-2 font-medium text-xs">{m.split(' ')[0]}</th>)}
              <th className="text-right py-2 px-3 font-semibold">Total Spend(₹L)</th>
            </tr>
          </thead>
          <tbody>
            {details.map(item => (
              <tr key={item.name} className="border-b border-border/50 hover:bg-muted/30">
                <td className="py-2 px-3 text-primary font-medium cursor-pointer hover:underline">{item.name}</td>
                {months.map(k => <td key={k} className="text-right py-2 px-2 text-xs">{(item[k] as number).toFixed(2)}</td>)}
                <td className="text-right py-2 px-3 font-bold text-primary">{item.total.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderChart = () => {
    if (activeTab === 'users') return chartView === 'monthly' ? renderUsersMonthly() : renderUsersQuarterly();
    if (activeTab === 'platforms') return chartView === 'monthly' ? renderPlatformsMonthly() : renderPlatformsQuarterly();
    return chartView === 'monthly' ? renderProjectsMonthly() : renderProjectsQuarterly();
  };

  const renderTable = () => {
    const isQ = chartView === 'quarterly';
    if (activeTab === 'users') return renderDetailTable('Team Name', chartData.userMonthlySpend, isQ);
    if (activeTab === 'platforms') return renderDetailTable('Platform', platformChartData.platformMonthlyDetails, isQ);
    return renderDetailTable('Project Name', projectChartData.projectMonthlyDetails, isQ);
  };

  const getTitle = () => {
    if (activeTab === 'users') return 'User Reports - 2026';
    if (activeTab === 'platforms') return 'Platform Reports - 2026';
    return 'Project Reports - 2026';
  };

  const getMonthlyLabel = () => {
    if (activeTab === 'users') return 'Monthly Performance Graph';
    if (activeTab === 'platforms') return 'Monthly Performance Graph';
    return 'Monthly Performance Graph';
  };

  const getQuarterlyLabel = () => {
    if (activeTab === 'users') return 'Quarterly Team Spend';
    if (activeTab === 'platforms') return 'Quarterly Team Spend';
    return 'Quarterly Team Spend';
  };

  return (
    <Card className="border-border/50">
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h3 className="font-display font-semibold text-lg">{getTitle()}</h3>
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
