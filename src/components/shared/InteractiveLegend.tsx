import { useCallback } from 'react';

interface InteractiveLegendProps {
  payload?: Array<{
    value: string;
    color: string;
    dataKey?: string;
    type?: string;
  }>;
  hiddenSeries: Set<string>;
  onToggle: (dataKey: string) => void;
}

/**
 * Reusable interactive legend for Recharts.
 * Click a legend item to toggle series visibility.
 */
const InteractiveLegend = ({ payload, hiddenSeries, onToggle }: InteractiveLegendProps) => {
  if (!payload) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
      {payload.map((entry, index) => {
        const key = entry.value || entry.dataKey || '';
        const isHidden = hiddenSeries.has(key);

        return (
          <button
            key={index}
            onClick={() => onToggle(key)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer hover:scale-105 select-none"
            style={{
              opacity: isHidden ? 0.35 : 1,
              background: isHidden ? 'hsl(var(--muted))' : `${entry.color}15`,
              border: `1.5px solid ${isHidden ? 'hsl(var(--border))' : entry.color}`,
              textDecoration: isHidden ? 'line-through' : 'none',
              color: isHidden ? 'hsl(var(--muted-foreground))' : entry.color,
            }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{
                background: isHidden ? 'hsl(var(--muted-foreground))' : entry.color,
              }}
            />
            {key}
          </button>
        );
      })}
    </div>
  );
};

export default InteractiveLegend;

/**
 * Hook to manage hidden series state
 */
export const useHiddenSeries = () => {
  const [hiddenSeries, setHiddenSeries] = useState<Set<string>>(new Set());

  const toggleSeries = useCallback((dataKey: string) => {
    setHiddenSeries(prev => {
      const next = new Set(prev);
      if (next.has(dataKey)) next.delete(dataKey);
      else next.add(dataKey);
      return next;
    });
  }, []);

  return { hiddenSeries, toggleSeries };
};

import { useState } from 'react';
