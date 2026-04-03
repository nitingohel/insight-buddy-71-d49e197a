import { useMemo, useState } from 'react';
import { Area, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { chartData } from '@/data/mockData';
import InteractiveLegend, { useHiddenSeries } from '@/components/shared/InteractiveLegend';

type DateFilter = 'today' | 'yesterday' | 'lastweek' | '14days' | '7days' | '1month' | '6months' | 'quarterly' | 'custom';

const DATE_FILTERS: { key: DateFilter; label: string }[] = [
  { key: 'today', label: 'Today' },
  { key: 'yesterday', label: 'Yesterday' },
  { key: 'lastweek', label: 'Last Week' },
  { key: '14days', label: 'Last 14 Days' },
  { key: '7days', label: 'Last 7 Days' },
  { key: '1month', label: 'Last Month' },
  { key: '6months', label: 'Last 6 Months' },
  { key: 'quarterly', label: 'Quarterly' },
  { key: 'custom', label: 'Custom' },
];

const ChartSection = () => {
  const [dateFilter, setDateFilter] = useState<DateFilter>('6months');
  const [customFrom, setCustomFrom] = useState('2025-10-01');
  const [customTo, setCustomTo] = useState('2026-03-31');
  const { hiddenSeries, toggleSeries } = useHiddenSeries();

  const filteredData = useMemo(() => {
    const data = chartData.performanceTrend;
    switch (dateFilter) {
      case '7days': return data.slice(-1);
      case '1month': return data.slice(-1);
      case '6months': return data.slice(-6);
      case 'quarterly': return data.slice(-4);
      case 'custom': return data;
      default: return data;
    }
  }, [dateFilter]);

  const tooltipStyle = {
    background: 'hsl(var(--card))',
    border: '1px solid hsl(var(--border))',
    borderRadius: 12,
    boxShadow: '0 8px 32px hsl(var(--foreground) / 0.1)',
  };

  const formatCurrency = (value: number) => `₹${value.toLocaleString('en-IN')}L`;

  return (
    <Card className="border-border/50 shadow-md">
      <CardContent className="p-6">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h3 className="text-lg font-display font-bold">Performance Overview</h3>
          <div className="flex items-center gap-3">
            {/* <Select value={dateFilter} onValueChange={v => setDateFilter(v as DateFilter)}>
              <SelectTrigger className="w-[180px] h-9 text-xs">
                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {DATE_FILTERS.map(f => (
                  <SelectItem key={f.key} value={f.key}>{f.label}</SelectItem>
                ))}
              </SelectContent>
            </Select> */}
            {dateFilter === 'custom' && (
              <Popover>
                <PopoverTrigger asChild>
                  <Button size="sm" variant="outline" className="rounded-xl text-xs h-9 gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    {customFrom} — {customTo}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-72 p-4" align="end">
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs font-semibold mb-1 block">From</label>
                      <Input type="date" value={customFrom} onChange={e => setCustomFrom(e.target.value)} className="h-8 text-xs" />
                    </div>
                    <div>
                      <label className="text-xs font-semibold mb-1 block">To</label>
                      <Input type="date" value={customTo} onChange={e => setCustomTo(e.target.value)} className="h-8 text-xs" />
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            )}
          </div>
        </div>

        <div className="overflow-hidden">
          {/* <h4 className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground"> */}
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickFormatter={v => `₹${v}L`} />
              <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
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
              <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(var(--metric-spend))" strokeWidth={2.5} dot={{ r: 4 }} name="Spend (₹)" hide={hiddenSeries.has('Spend (₹)')} />
              <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="hsl(var(--metric-revenue))" fill="hsl(var(--metric-revenue) / 0.15)" strokeWidth={2} name="Revenue (₹)" hide={hiddenSeries.has('Revenue (₹)')} />
              <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(var(--metric-leads))" strokeWidth={2} dot={{ r: 3 }} name="Leads/Conversion" hide={hiddenSeries.has('Leads/Conversion')} />
              <Line yAxisId="right" type="monotone" dataKey="roas" stroke="hsl(var(--metric-roas))" strokeWidth={2} dot={{ r: 3 }} name="ROAS Ratio" hide={hiddenSeries.has('ROAS Ratio')} />
              <Line yAxisId="left" type="monotone" dataKey="cpa" stroke="hsl(var(--metric-cpa))" strokeWidth={1.5} strokeDasharray="5 5" dot={{ r: 2 }} name="CPA (₹)" hide={hiddenSeries.has('CPA (₹)')} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChartSection;
