import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Users, Globe, FolderKanban } from 'lucide-react';
import { motion } from 'framer-motion';

interface DashboardTabsProps {
  activeTab: 'users' | 'platforms' | 'projects';
  onChange: (tab: 'users' | 'platforms' | 'projects') => void;
}

const tabs = [
  { key: 'users' as const, label: 'Team Reports', icon: Users },
  { key: 'platforms' as const, label: 'Platform Reports', icon: Globe },
  { key: 'projects' as const, label: 'Project Reports', icon: FolderKanban },
];

const DashboardTabs = ({ activeTab, onChange }: DashboardTabsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const updateIndicator = (idx: number) => {
    const el = tabRefs.current[idx];
    const container = containerRef.current;
    if (el && container) {
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      setIndicator({ left: eRect.left - cRect.left, width: eRect.width });
    }
  };

  useEffect(() => {
    if (hoveredIdx !== null) {
      updateIndicator(hoveredIdx);
    } else {
      const idx = tabs.findIndex(t => t.key === activeTab);
      updateIndicator(idx);
    }
  }, [activeTab, hoveredIdx]);

  return (
    <div className="flex justify-center">
      <div
        ref={containerRef}
        className="relative inline-flex items-center gap-1 rounded-full p-1.5"
        style={{
          background: 'hsl(var(--foreground) / 0.05)',
          backdropFilter: 'blur(40px)',
          WebkitBackdropFilter: 'blur(40px)',
          border: '1px solid hsl(var(--foreground) / 0.1)',
          boxShadow: 'inset 0 1px 3px hsl(var(--background) / 0.4), inset 0 -1px 2px hsl(var(--foreground) / 0.05), 0 8px 32px hsl(var(--foreground) / 0.08)',
        }}
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {/* Animated glass pill */}
        <motion.div
          className="absolute top-1.5 bottom-1.5 rounded-full"
          style={{
            background: 'linear-gradient(135deg, hsl(var(--primary) / 0.12), hsl(var(--primary) / 0.06))',
            backdropFilter: 'blur(30px)',
            WebkitBackdropFilter: 'blur(30px)',
            border: '1px solid hsl(var(--primary) / 0.25)',
            boxShadow: '0 0 24px hsl(var(--primary) / 0.1), inset 0 1px 2px hsl(var(--background) / 0.5), inset 0 -1px 1px hsl(var(--primary) / 0.08)',
          }}
          animate={{
            left: indicator.left,
            width: indicator.width,
            opacity: 1,
          }}
          transition={{
            type: 'spring',
            stiffness: 400,
            damping: 28,
            mass: 0.8,
          }}
        />

        {tabs.map((tab, idx) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              ref={el => { tabRefs.current[idx] = el; }}
              onClick={() => onChange(tab.key)}
              onMouseEnter={() => setHoveredIdx(idx)}
              className={cn(
                "relative z-10 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-200",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <tab.icon className={cn(
                "w-4 h-4 transition-all duration-200",
                isActive && "scale-110"
              )} />
              <span className="whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DashboardTabs;
