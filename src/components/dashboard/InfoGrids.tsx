import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { users, platforms, projects, notifications, chartData } from '@/data/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, AlertTriangle, Clock, Users as UsersIcon, Globe, FolderKanban, DollarSign } from 'lucide-react';

const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))'];

interface InfoGridsProps {
  activeTab: 'users' | 'platforms' | 'projects';
}

const InfoGrids = ({ activeTab }: InfoGridsProps) => {
  const recentUsers = users.slice(-5).reverse();
  const budgetWarningProjects = projects.filter(p => p.budgetUsed > 80);
  const topROASProjects = [...projects].sort((a, b) => parseFloat(b.roas) - parseFloat(a.roas)).slice(0, 5);
  const activeProjects = projects.filter(p => p.status === 'Active');
  const topSpendProjects = [...projects].sort((a, b) => parseFloat(b.spend.replace(/[₹L,]/g, '')) - parseFloat(a.spend.replace(/[₹L,]/g, ''))).slice(0, 5);

  // ===== USERS TAB GRIDS =====
  const renderUsersGrids = () => (
    <>
      {/* Recently Added Users */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <UsersIcon className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Recently Added Users</h4>
          </div>
          <div className="space-y-3">
            {recentUsers.map(u => (
              <div key={u.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{u.avatar}</div>
                  <div>
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.role}</p>
                  </div>
                </div>
                <Badge variant={u.status === 'Active' ? 'default' : u.status === 'Pending' ? 'secondary' : 'outline'} className="text-[10px]">{u.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Users by Role */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <UsersIcon className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Users by Role</h4>
          </div>
          <div className="space-y-3">
            {['Super Admin', 'Account Manager', 'Media Buyer', 'Data Analyst'].map((role, i) => {
              const count = users.filter(u => u.role === role).length;
              const activeCount = users.filter(u => u.role === role && u.status === 'Active').length;
              return (
                <div key={role} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-sm font-medium">{role}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold">{count}</span>
                    <span className="text-xs text-muted-foreground ml-1">({activeCount} active)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Top Spenders */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Top Spenders (Team)</h4>
          </div>
          <div className="space-y-3">
            {chartData.userMonthlySpend.sort((a, b) => b.total - a.total).slice(0, 5).map((u, i) => (
              <div key={u.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <span className="text-sm font-medium">{u.name}</span>
                </div>
                <span className="text-sm font-bold text-primary">₹{u.total.toFixed(1)}L</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Alerts */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">System Alerts</h4>
          </div>
          <div className="space-y-2">
            {notifications.filter(n => !n.read).map(n => (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <div className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${n.type === 'warning' ? 'bg-warning' : n.type === 'error' ? 'bg-destructive' : 'bg-info'}`} />
                <div className="flex-1">
                  <p className="text-sm">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* User Activity */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Recent Login Activity</h4>
          </div>
          <div className="space-y-3">
            {users.filter(u => u.lastLogin === 'Today').slice(0, 5).map(u => (
              <div key={u.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{u.avatar}</div>
                  <div>
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.department}</p>
                  </div>
                </div>
                <Badge variant="default" className="text-[10px]">Online</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Spend Share */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <h4 className="font-display font-semibold mb-4">Platform Spend Share</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={chartData.platformSpendShare} cx="50%" cy="50%" outerRadius={75} innerRadius={45} dataKey="value" paddingAngle={2} label={({ name, value }) => `${value}%`} labelLine={{ strokeWidth: 1 }}>
                {chartData.platformSpendShare.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {chartData.platformSpendShare.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span>{p.name}</span>
                </div>
                <span className="font-semibold">{p.spend}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );

  // ===== PLATFORMS TAB GRIDS =====
  const renderPlatformsGrids = () => (
    <>
      {/* Platform Overview */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Platform Status</h4>
          </div>
          <div className="space-y-3">
            {platforms.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">{p.icon}</div>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.channels.length} channels</p>
                  </div>
                </div>
                <Badge variant={p.status === 'Connected' ? 'default' : p.status === 'Expiring' ? 'secondary' : 'outline'} className="text-[10px]">{p.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Spend Share Pie */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <h4 className="font-display font-semibold mb-4">Spend Share Distribution</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={chartData.platformSpendShare} cx="50%" cy="50%" outerRadius={75} innerRadius={45} dataKey="value" paddingAngle={2} label={({ name, value }) => `${value}%`} labelLine={{ strokeWidth: 1 }}>
                {chartData.platformSpendShare.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {chartData.platformSpendShare.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span>{p.name}</span>
                </div>
                <span className="font-semibold">{p.spend}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Spend by Platform */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Platform Spend & ROAS</h4>
          </div>
          <div className="space-y-3">
            {platforms.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.projects} projects</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{p.spendMTD}</p>
                  <p className="text-xs text-muted-foreground">ROAS: {p.avgROAS}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Platform Projects Count */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <FolderKanban className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Projects per Platform</h4>
          </div>
          <div className="space-y-3">
            {platforms.map((p, i) => (
              <div key={p.id} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{p.name}</span>
                  <span className="text-muted-foreground">{p.projects} projects</span>
                </div>
                <div className="w-full h-2 rounded-full bg-muted">
                  <div className="h-full rounded-full transition-all" style={{ width: `${(p.projects / 30) * 100}%`, backgroundColor: COLORS[i] }} />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Token Alerts */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h4 className="font-display font-semibold">Platform Alerts</h4>
          </div>
          <div className="space-y-2">
            {platforms.filter(p => p.status !== 'Connected').map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-warning/5 border border-warning/20">
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">Token: {p.tokenExpiry || 'Disconnected'}</p>
                </div>
                <Badge variant="secondary" className="text-[10px]">{p.status}</Badge>
              </div>
            ))}
            {platforms.every(p => p.status === 'Connected') && (
              <p className="text-sm text-muted-foreground text-center py-4">All platforms connected ✓</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* System Alerts */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">System Alerts</h4>
          </div>
          <div className="space-y-2">
            {notifications.filter(n => !n.read).map(n => (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                <div className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${n.type === 'warning' ? 'bg-warning' : n.type === 'error' ? 'bg-destructive' : 'bg-info'}`} />
                <div className="flex-1">
                  <p className="text-sm">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );

  // ===== PROJECTS TAB GRIDS =====
  const renderProjectsGrids = () => (
    <>
      {/* Top ROAS Projects */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Top Projects by ROAS</h4>
          </div>
          <div className="space-y-3">
            {topROASProjects.map((p, i) => (
              <div key={p.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.client}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-primary">{p.roas}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Top Spend Projects */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Top Projects by Spend</h4>
          </div>
          <div className="space-y-3">
            {topSpendProjects.map((p, i) => (
              <div key={p.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{i + 1}</span>
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.manager}</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-primary">{p.spend}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Budget Warnings */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-warning" />
            <h4 className="font-display font-semibold">Budget Alerts</h4>
          </div>
          <div className="space-y-3">
            {budgetWarningProjects.length > 0 ? budgetWarningProjects.map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-warning/5 border border-warning/20">
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">Budget: {p.budget}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-warning">{p.budgetUsed}%</p>
                  <p className="text-xs text-muted-foreground">used</p>
                </div>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground text-center py-4">No budget alerts</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Active Projects List */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <FolderKanban className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Active Projects</h4>
          </div>
          <div className="space-y-3">
            {activeProjects.slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.platforms.join(', ')}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{p.spend}</p>
                  <p className="text-xs text-muted-foreground">Leads: {p.leads}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Project Types */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <FolderKanban className="w-4 h-4 text-primary" />
            <h4 className="font-display font-semibold">Projects by Type</h4>
          </div>
          <div className="space-y-3">
            {['Real Estate', 'Healthcare', 'Education'].map((type, i) => {
              const count = projects.filter(p => p.type === type).length;
              return (
                <div key={type} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{type}</span>
                    <span className="text-muted-foreground">{count} projects</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-muted">
                    <div className="h-full rounded-full transition-all" style={{ width: `${(count / projects.length) * 100}%`, backgroundColor: COLORS[i] }} />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Platform Spend Share */}
      <Card className="border-border/50">
        <CardContent className="p-5">
          <h4 className="font-display font-semibold mb-4">Project Spend by Platform</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={chartData.platformSpendShare} cx="50%" cy="50%" outerRadius={75} innerRadius={45} dataKey="value" paddingAngle={2} label={({ name, value }) => `${value}%`} labelLine={{ strokeWidth: 1 }}>
                {chartData.platformSpendShare.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-2">
            {chartData.platformSpendShare.map((p, i) => (
              <div key={p.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span>{p.name}</span>
                </div>
                <span className="font-semibold">{p.spend}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {activeTab === 'users' && renderUsersGrids()}
      {activeTab === 'platforms' && renderPlatformsGrids()}
      {activeTab === 'projects' && renderProjectsGrids()}
    </div>
  );
};

export default InfoGrids;
