import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Users, FolderKanban, DollarSign, TrendingUp } from 'lucide-react';
import { users, projects, platformActiveUsers } from '@/data/mockData';
import { cn } from '@/lib/utils';

const platformNames = Object.keys(platformActiveUsers);

const KpiCards = () => {
  const [platformIndex, setPlatformIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

  const activeUsers = users.filter(u => u.status === 'Active').length;
  const activeProjects = projects.filter(p => p.status === 'Active').length;

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setPlatformIndex(prev => (prev + 1) % platformNames.length);
        setAnimating(false);
      }, 300);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const currentPlatform = platformNames[platformIndex];
  const currentCount = platformActiveUsers[currentPlatform];

  const kpis = [
    {
      label: 'Active Users',
      value: activeUsers.toString(),
      icon: Users,
      subtitle: (
        <div className={cn(
          "transition-all duration-300 text-xs text-muted-foreground mt-1",
          animating ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
        )}>
          <span className="font-semibold text-primary">{currentCount}</span> on {currentPlatform}
        </div>
      ),
    },
    {
      label: 'Active Projects',
      value: activeProjects.toString(),
      icon: FolderKanban,
      subtitle: <span className="text-xs text-muted-foreground mt-1">across {new Set(projects.flatMap(p => p.platforms)).size} platforms</span>,
    },
    {
      label: 'Current Month Spend',
      value: '₹48.2L',
      icon: DollarSign,
      subtitle: <span className="text-xs text-success mt-1">+6% vs last month</span>,
    },
    {
      label: 'Current Month Revenue',
      value: '₹1.83Cr',
      icon: TrendingUp,
      subtitle: <span className="text-xs text-success mt-1">+15% vs last month</span>,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, i) => (
        <Card key={i} className="hover:shadow-lg transition-all duration-300 border-border/50 bg-card/80 backdrop-blur-sm">
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-muted-foreground font-medium">{kpi.label}</span>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <kpi.icon className="w-5 h-5 text-primary" />
              </div>
            </div>
            <p className="text-3xl font-display font-bold">{kpi.value}</p>
            {kpi.subtitle}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default KpiCards;
