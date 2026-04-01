import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface Tab {
  key: string;
  label: string;
  icon?: LucideIcon;
}

interface Props {
  tabs: Tab[];
  activeTab: string;
  onChange: (key: string) => void;
}

const GlassTabs = ({ tabs, activeTab, onChange }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [hoverIndicator, setHoverIndicator] = useState<{ left: number; width: number } | null>(null);

  const activeIdx = tabs.findIndex(t => t.key === activeTab);

  useEffect(() => {
    const el = tabRefs.current[activeIdx];
    if (el && containerRef.current) {
      const cr = containerRef.current.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      setIndicator({ left: er.left - cr.left, width: er.width });
    }
  }, [activeIdx, tabs]);

  const handleHover = (idx: number) => {
    const el = tabRefs.current[idx];
    if (el && containerRef.current) {
      const cr = containerRef.current.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      setHoverIndicator({ left: er.left - cr.left, width: er.width });
    }
  };

  const displayIndicator = hoverIndicator || indicator;

  return (
    <div
      ref={containerRef}
      className="relative inline-flex items-center gap-1 p-1 rounded-2xl"
      style={{
        background: 'hsl(var(--muted) / 0.5)',
        border: '1px solid hsl(var(--border) / 0.5)',
        backdropFilter: 'blur(16px)',
      }}
      onMouseLeave={() => setHoverIndicator(null)}
    >
      <motion.div
        className="absolute top-1 bottom-1 rounded-xl"
        style={{
          background: 'hsl(var(--background) / 0.9)',
          boxShadow: '0 2px 16px hsl(var(--primary) / 0.15), inset 0 1px 0 hsl(var(--background) / 0.5)',
          border: '1px solid hsl(var(--border) / 0.4)',
          backdropFilter: 'blur(24px)',
        }}
        animate={{ left: displayIndicator.left, width: displayIndicator.width }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      />
      {tabs.map((tab, i) => {
        const Icon = tab.icon;
        const isActive = tab.key === activeTab;
        return (
          <button
            key={tab.key}
            ref={el => { tabRefs.current[i] = el; }}
            onClick={() => onChange(tab.key)}
            onMouseEnter={() => handleHover(i)}
            className={cn(
              "relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200",
              isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {Icon && <Icon className="w-4 h-4" />}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default GlassTabs;
