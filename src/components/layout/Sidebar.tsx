import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import {
  LayoutDashboard, Users, Shield, Globe, FolderKanban,
  BarChart3, FileText, TrendingUp, Plug, Settings,
  LogOut, ChevronLeft, ChevronRight, Moon, Sun
} from 'lucide-react';

const navItems = [
  { label: 'MANAGEMENT', type: 'section' as const },
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Management', type: 'group' as const, icon: Settings, children: [
    { path: '/users', label: 'Users', icon: Users },
    { path: '/roles', label: 'Roles & Permissions', icon: Shield },
    { path: '/platforms', label: 'Platforms', icon: Globe },
    { path: '/projects', label: 'Projects', icon: FolderKanban },
  ]},
  { label: 'DATA', type: 'section' as const },
  { path: '/performance', label: 'Performance Entry', icon: BarChart3 },
  { label: 'REPORTS', type: 'section' as const },
  { path: '/reports/team', label: 'Team Reports', icon: Users },
  { path: '/reports/platform', label: 'Platform Reports', icon: Globe },
  { path: '/reports/project', label: 'Project Reports', icon: FolderKanban },
  { label: 'INTEGRATIONS', type: 'section' as const },
  { path: '/connectors', label: 'Connectors', icon: Plug },
  { label: 'SETTINGS', type: 'section' as const },
  { path: '/settings', label: 'Settings', icon: Settings },
];

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);
  const [openGroups, setOpenGroups] = useState<string[]>(['Management']);
  const location = useLocation();
  const { currentUser, proxyUser, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const activeUser = proxyUser || currentUser;

  const toggleGroup = (label: string) => {
    setOpenGroups(prev => prev.includes(label) ? prev.filter(g => g !== label) : [...prev, label]);
  };

  return (
    <aside className={cn(
      "h-screen bg-sidebar text-sidebar-foreground flex flex-col border-r border-sidebar-border transition-all duration-300 sticky top-0",
      collapsed ? "w-[70px]" : "w-[260px]"
    )}>
      {/* Logo */}
      <div className="p-4 flex items-center gap-3 border-b border-sidebar-border">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm shrink-0">
          A
        </div>
        {!collapsed && (
          <div>
            <h1 className="font-display font-bold text-sm text-sidebar-primary-foreground">AdtoRise PMS</h1>
            <p className="text-[10px] text-sidebar-foreground/60">an olbuz company</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-2">
        {navItems.map((item, i) => {
          if (item.type === 'section') {
            if (collapsed) return <div key={i} className="my-2 mx-3 border-t border-sidebar-border" />;
            return (
              <div key={i} className="px-4 pt-4 pb-1">
                <span className="text-[10px] font-semibold tracking-widest text-sidebar-foreground/40 uppercase">{item.label}</span>
              </div>
            );
          }

          if (item.type === 'group' && item.children) {
            const Icon = item.icon!;
            const isOpen = openGroups.includes(item.label);
            const isChildActive = item.children.some(c => location.pathname === c.path);
            return (
              <div key={i}>
                <button
                  onClick={() => toggleGroup(item.label)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-sidebar-accent",
                    isChildActive && "text-sidebar-primary"
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{item.label}</span>
                      <ChevronRight className={cn("w-3 h-3 transition-transform", isOpen && "rotate-90")} />
                    </>
                  )}
                </button>
                {isOpen && !collapsed && item.children.map((child, j) => {
                  const ChildIcon = child.icon;
                  const isActive = location.pathname === child.path;
                  return (
                    <Link
                      key={j}
                      to={child.path}
                      className={cn(
                        "flex items-center gap-3 pl-11 pr-4 py-2 text-sm transition-colors hover:bg-sidebar-accent",
                        isActive && "bg-sidebar-accent text-sidebar-primary border-r-2 border-sidebar-primary"
                      )}
                    >
                      <ChildIcon className="w-4 h-4 shrink-0" />
                      <span>{child.label}</span>
                    </Link>
                  );
                })}
              </div>
            );
          }

          if (item.path) {
            const Icon = item.icon!;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={i}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-sidebar-accent",
                  isActive && "bg-sidebar-accent text-sidebar-primary border-r-2 border-sidebar-primary"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span>{item.label}</span>}
              </Link>
            );
          }

          return null;
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-3 space-y-2">
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors">
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <button onClick={() => setCollapsed(!collapsed)} className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors ml-auto">
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>
        {!collapsed && activeUser && (
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
              {activeUser.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{activeUser.name}</p>
              <p className="text-[10px] text-sidebar-foreground/60 truncate">{activeUser.email}</p>
            </div>
            <button onClick={logout} className="p-1.5 rounded hover:bg-sidebar-accent text-sidebar-foreground/60 hover:text-destructive">
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
