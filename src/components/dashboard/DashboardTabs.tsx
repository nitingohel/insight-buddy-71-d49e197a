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

  useEffect(() => {
    const idx = tabs.findIndex(t => t.key === activeTab);
    const el = tabRefs.current[idx];
    const container = containerRef.current;
    if (el && container) {
      const cRect = container.getBoundingClientRect();
      const eRect = el.getBoundingClientRect();
      setIndicator({
        left: eRect.left - cRect.left,
        width: eRect.width,
      });
    }
  }, [activeTab]);

  return (
    <div className="flex justify-center">
      <div
        ref={containerRef}
        className="relative inline-flex items-center gap-1 rounded-full p-1.5"
        style={{
          background: 'hsl(var(--foreground) / 0.08)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid hsl(var(--foreground) / 0.08)',
          boxShadow: 'inset 0 1px 2px hsl(var(--foreground) / 0.06), 0 4px 24px hsl(var(--foreground) / 0.06)',
        }}
      >
        {/* Animated glass indicator */}
        <motion.div
          className="absolute top-1 bottom-1 rounded-full"
          style={{
            background: 'hsl(var(--primary) / 0.15)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid hsl(var(--primary) / 0.3)',
            boxShadow: '0 0 20px hsl(var(--primary) / 0.15), inset 0 1px 1px hsl(var(--background) / 0.3)',
          }}
          animate={{
            left: indicator.left,
            width: indicator.width,
          }}
          transition={{
            type: 'spring',
            stiffness: 350,
            damping: 30,
          }}
        />

        {tabs.map((tab, idx) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              ref={el => { tabRefs.current[idx] = el; }}
              onClick={() => onChange(tab.key)}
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
