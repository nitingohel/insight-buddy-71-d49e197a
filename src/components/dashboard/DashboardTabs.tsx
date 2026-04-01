import { cn } from '@/lib/utils';
import { Users, Globe, FolderKanban } from 'lucide-react';

interface DashboardTabsProps {
  activeTab: 'users' | 'platforms' | 'projects';
  onChange: (tab: 'users' | 'platforms' | 'projects') => void;
}

const tabs = [
  { key: 'users' as const, label: 'Users', icon: Users, description: 'View team performance and analytics', count: '9 Teams' },
  { key: 'platforms' as const, label: 'Platforms', icon: Globe, description: 'Analyze platform performance metrics', count: '4 Platforms' },
  { key: 'projects' as const, label: 'Projects', icon: FolderKanban, description: 'Manage projects and performance data', count: '54 Projects' },
];

const DashboardTabs = ({ activeTab, onChange }: DashboardTabsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={cn(
              "relative p-6 rounded-2xl border text-left transition-all duration-300 group overflow-hidden",
              isActive
                ? "border-primary/50 bg-primary/5 shadow-lg shadow-primary/10"
                : "border-border/50 bg-card/40 hover:bg-card/60 hover:border-border"
            )}
            style={{
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
            }}
          >
            {/* Glass shine effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
            
            {isActive && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-primary/80 to-primary/40 rounded-t-2xl" />
            )}

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <tab.icon className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                )} />
                <h3 className={cn(
                  "font-display font-semibold text-lg transition-colors",
                  isActive ? "text-primary" : "text-foreground"
                )}>
                  {tab.label} Reports
                </h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{tab.description}</p>
              <span className={cn(
                "text-sm font-semibold",
                isActive ? "text-primary" : "text-muted-foreground"
              )}>
                {tab.count}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default DashboardTabs;
