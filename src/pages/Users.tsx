import { useState, useMemo, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Checkbox } from "@/components/ui/checkbox";
import { users as allUsers, platforms, roles, projects, chartData } from "@/data/mockData";
import { useAuth } from "@/contexts/AuthContext";
import { Search, Plus, Download, Edit, Trash2, Eye, TrendingUp, FolderKanban, Users as UsersIcon, UserCheck, UserX, Clock } from "lucide-react";
import SwitchUserDropdown from "@/components/shared/SwitchUserDropdown";
import PermissionGate from "@/components/shared/PermissionGate";
import type { User } from "@/data/mockData";
import AdvancedPagination from "@/components/shared/AdvancedPagination";
import { addInvite, getSignups, signupToUser, generateSignupLink } from "@/services/inviteStore";
import { sendInviteEmail, isEmailConfigured } from "@/services/email.service";
import { Copy, CheckCheck, Loader2, Mail, Link2 } from "lucide-react";
import GlassTabs from "@/components/shared/GlassTabs";
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const AVATAR_COLORS = [
  { bg: 'bg-blue-600', text: 'text-white' },
  { bg: 'bg-emerald-600', text: 'text-white' },
  { bg: 'bg-purple-600', text: 'text-white' },
  { bg: 'bg-orange-600', text: 'text-white' },
  { bg: 'bg-pink-600', text: 'text-white' },
  { bg: 'bg-cyan-600', text: 'text-white' },
  { bg: 'bg-red-600', text: 'text-white' },
  { bg: 'bg-indigo-600', text: 'text-white' },
  { bg: 'bg-teal-600', text: 'text-white' },
  { bg: 'bg-amber-600', text: 'text-white' },
];

const ROLE_BADGE_COLORS: Record<string, string> = {
  'Super Admin': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  'Admin': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  'Manager': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  'Client': 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  'User': 'bg-gray-100 text-gray-600 dark:bg-gray-800/50 dark:text-gray-300',
};

const STATUS_COLORS: Record<string, string> = {
  Active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Inactive: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
};

const getAvatarColor = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
};

const getInitials = (name: string) => {
  const parts = name.split(' ').filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
};

const Users = () => {
  const [userList, setUserList] = useState(allUsers);
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("all");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [showInviteDialog, setShowInviteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [proxyView, setProxyView] = useState<User | null>(null);
  const [proxyTab, setProxyTab] = useState("report");
  const [metricsFilter, setMetricsFilter] = useState("all");
  const { proxyLogin } = useAuth();
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("User");
  const [inviteSent, setInviteSent] = useState(false);
  const [inviteLink, setInviteLink] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);
  const [editError, setEditError] = useState("");

  // Sync signups from localStorage into user list — poll every 3s for real-time feel
  useEffect(() => {
    const syncSignups = () => {
      const signups = getSignups();
      const signupUsers = signups.map(signupToUser);
      // Also apply any admin status/role updates from localStorage
      const statusUpdates = JSON.parse(localStorage.getItem('pms_user_status') || '{}');
      const updatedSignupUsers = signupUsers.map(u => {
        const status = statusUpdates[u.email.toLowerCase()];
        const role = statusUpdates[`${u.email.toLowerCase()}_role`];
        return { ...u, status: status || u.status, role: role || u.role };
      });
      setUserList(prev => {
        const mockEmails = new Set(allUsers.map(u => u.email.toLowerCase()));
        const merged = [...allUsers];
        for (const su of updatedSignupUsers) {
          if (!mockEmails.has(su.email.toLowerCase())) {
            const existing = merged.find(u => u.email.toLowerCase() === su.email.toLowerCase());
            if (!existing) merged.push(su);
          }
        }
        // Only update if changed
        if (merged.length !== prev.length) return merged;
        return prev;
      });
    };
    syncSignups();
    const interval = setInterval(syncSignups, 3000);
    return () => clearInterval(interval);
  }, []);

  const [formData, setFormData] = useState({
    name: "", email: "", phone: "",
    role: "User", status: "Pending" as "Active" | "Inactive" | "Pending",
  });

  const filterOptions: Record<string, string[]> = {
    role: [...new Set(userList.map(u => u.role))],
    status: ["Active", "Inactive", "Pending"],
  };

  const toggleFilter = (val: string) => {
    setSelectedFilters(prev => prev.includes(val) ? prev.filter(f => f !== val) : [...prev, val]);
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = userList.filter(u =>
      u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    );
    if (filterBy !== "all" && selectedFilters.length > 0) {
      if (filterBy === "role") list = list.filter(u => selectedFilters.includes(u.role));
      if (filterBy === "status") list = list.filter(u => selectedFilters.includes(u.status));
    }
    return [...list].sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "role") return a.role.localeCompare(b.role);
      if (sortBy === "projects") return b.projects - a.projects;
      return 0;
    });
  }, [userList, search, filterBy, selectedFilters, sortBy]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const stats = {
    total: userList.length,
    active: userList.filter(u => u.status === "Active").length,
    inactive: userList.filter(u => u.status === "Inactive").length,
    pending: userList.filter(u => u.status === "Pending").length,
  };

  const openCreate = () => {
    setInviteEmail("");
    setInviteSent(false);
    setShowInviteDialog(true);
  };
  const openEdit = (u: User) => {
    setEditUser(u);
    setFormData({ name: u.name, email: u.email, phone: u.phone || "", role: u.role, status: u.status });
    setEditError("");
    setShowEditDialog(true);
  };

  const [inviteSending, setInviteSending] = useState(false);
  const [inviteMethod, setInviteMethod] = useState<'email' | 'link-only'>('link-only');

  const sendInvite = async () => {
    if (!inviteEmail.trim()) return;
    setInviteSending(true);
    const invite = addInvite(inviteEmail.trim());
    const link = generateSignupLink(invite.email, invite.token);
    setInviteLink(link);
    setLinkCopied(false);

    // Try sending real email
    const result = await sendInviteEmail(invite.email, link);
    setInviteMethod(result.method);
    setInviteSending(false);
    setInviteSent(true);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Fallback
      const el = document.createElement('textarea');
      el.value = inviteLink;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    }
  };

  const saveUser = () => {
    if (editUser) {
      if (formData.status === "Active" && formData.role === "User") {
        setEditError("Please assign a proper role before activating the user.");
        return;
      }
      setUserList(prev => prev.map(u => u.id === editUser.id ? {
        ...u, name: formData.name, email: formData.email, role: formData.role, status: formData.status, phone: formData.phone,
        avatar: getInitials(formData.name),
      } : u));
      // Persist status + role changes to localStorage for login checks
      const statusUpdates = JSON.parse(localStorage.getItem('pms_user_status') || '{}');
      statusUpdates[formData.email.toLowerCase()] = formData.status;
      statusUpdates[`${formData.email.toLowerCase()}_role`] = formData.role;
      localStorage.setItem('pms_user_status', JSON.stringify(statusUpdates));
    }
    setShowEditDialog(false);
    setEditError("");
  };

  const deleteUser = (id: string) => { setUserList(prev => prev.filter(u => u.id !== id)); setDeleteConfirm(null); };

  const exportCSV = () => {
    const csv = ["Name,Email,Role,Projects,Status,Last Login,Phone",
      ...filtered.map(u => `${u.name},${u.email},${u.role},${u.projects},${u.status},${u.lastLogin},${u.phone || ""}`)
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "users.csv"; a.click();
  };

  const openProxy = (u: User) => { setProxyView(u); setProxyTab("report"); };

  const proxyUserProjects = useMemo(() => {
    if (!proxyView) return [];
    return projects.filter(p => p.manager === proxyView.name);
  }, [proxyView]);

  const proxyUserChartData = useMemo(() => {
    if (!proxyView) return [];
    const userData = chartData.userMonthlySpend.find(u => u.name === proxyView.name);
    if (!userData) return chartData.performanceTrend;
    const months = ["Apr 2025", "May 2025", "Jun 2025", "Jul 2025", "Aug 2025", "Sep 2025", "Oct 2025", "Nov 2025", "Dec 2025", "Jan 2026", "Feb 2026", "Mar 2026"];
    const keys = ["apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec", "jan", "feb", "mar"] as const;
    return months.map((month, i) => {
      const spend = (userData as any)[keys[i]] * 100000;
      return { month, spend, revenue: spend * 3.8, leads: Math.round(spend / 380), roas: 3.8, cpa: 380 };
    });
  }, [proxyView]);

  // Proxy View
  if (proxyView) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-display font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome back, <span className="font-semibold text-foreground">{proxyView.name}</span>!</p>
          </div>
          <SwitchUserDropdown
            currentProxyUser={proxyView}
            onSwitchUser={u => { setProxyView(u); setProxyTab("report"); }}
            onBackToAdmin={() => setProxyView(null)}
          />
        </div>
        <GlassTabs
          tabs={[
            { key: "report", label: "My Report", icon: TrendingUp },
            { key: "project", label: "My Project", icon: FolderKanban },
          ]}
          activeTab={proxyTab}
          onChange={setProxyTab}
        />
        {proxyTab === "report" && (
          <div className="space-y-6">
            <Card className="shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-bold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" /> Performance Metrics
                  </h3>
                  <Select value={metricsFilter} onValueChange={setMetricsFilter}>
                    <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Metrics</SelectItem>
                      <SelectItem value="spend">Spend</SelectItem>
                      <SelectItem value="revenue">Revenue</SelectItem>
                      <SelectItem value="leads">Leads</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={proxyUserChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" angle={-45} textAnchor="end" height={60} />
                    <YAxis yAxisId="left" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" tickFormatter={(v: number) => `₹${(v / 100000).toFixed(0)}L`} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                    <Legend />
                    {(metricsFilter === "all" || metricsFilter === "spend") && <Line yAxisId="left" type="monotone" dataKey="spend" stroke="hsl(var(--metric-spend))" strokeWidth={2} name="Spend (₹)" dot={{ r: 3 }} />}
                    {(metricsFilter === "all" || metricsFilter === "revenue") && <Area yAxisId="left" type="monotone" dataKey="revenue" fill="hsl(var(--metric-revenue) / 0.15)" stroke="hsl(var(--metric-revenue))" strokeWidth={2} name="Revenue (₹)" />}
                    {(metricsFilter === "all" || metricsFilter === "leads") && <Line yAxisId="right" type="monotone" dataKey="leads" stroke="hsl(var(--metric-leads))" strokeWidth={2} name="Leads" dot={{ r: 3 }} />}
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card className="shadow-md">
              <CardContent className="p-4">
                <h3 className="font-display font-bold mb-4">Performance Table (Project Level)</h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-bold">Project</TableHead>
                      <TableHead className="text-right font-bold">Spend</TableHead>
                      <TableHead className="text-right font-bold">Revenue</TableHead>
                      <TableHead className="text-right font-bold">Leads</TableHead>
                      <TableHead className="text-right font-bold">ROAS</TableHead>
                      <TableHead className="text-right font-bold">CPA</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {proxyUserProjects.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-semibold text-primary">{p.name}</TableCell>
                        <TableCell className="text-right">{p.spend}</TableCell>
                        <TableCell className="text-right">{p.revenue}</TableCell>
                        <TableCell className="text-right">{p.leads.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{p.roas}</TableCell>
                        <TableCell className="text-right">{p.cpl}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}
        {proxyTab === "project" && (
          <Card className="shadow-md">
            <CardContent className="p-4">
              <h3 className="font-display font-bold mb-4 text-primary">{proxyUserProjects.length} Assigned Projects</h3>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-bold">Project</TableHead>
                    <TableHead className="font-bold">Client</TableHead>
                    <TableHead className="font-bold">Type</TableHead>
                    <TableHead className="font-bold">Country</TableHead>
                    <TableHead className="font-bold">Platforms</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {proxyUserProjects.map(p => (
                    <TableRow key={p.id}>
                      <TableCell className="font-semibold">{p.name}</TableCell>
                      <TableCell>{p.client}</TableCell>
                      <TableCell><Badge variant="outline" className="text-[10px]">{p.type}</Badge></TableCell>
                      <TableCell className="text-sm">{p.country}</TableCell>
                      <TableCell className="text-sm">{p.platforms.join(", ")}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-display font-bold">User Management</h1>
          <p className="text-sm text-muted-foreground">Manage team members, roles and access</p>
        </div>
        <div className="flex gap-2">
          <PermissionGate permission="Export_performance_entries">
            <Button variant="outline" size="sm" onClick={exportCSV}><Download className="w-4 h-4 mr-1" />Export</Button>
          </PermissionGate>
          <PermissionGate permission="Create_users">
            <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Invite User</Button>
          </PermissionGate>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: stats.total, icon: UsersIcon, color: "bg-blue-500/10 text-blue-600" },
          { label: "Active", value: stats.active, icon: UserCheck, color: "bg-emerald-500/10 text-emerald-600" },
          { label: "Inactive", value: stats.inactive, icon: UserX, color: "bg-red-500/10 text-red-600" },
          { label: "Pending", value: stats.pending, icon: Clock, color: "bg-amber-500/10 text-amber-600" },
        ].map((s, i) => (
          <Card key={i} className="shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-display font-bold">{s.value}</p>
                  <p className="text-xs font-semibold text-muted-foreground">{s.label}</p>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${s.color}`}>
                  <s.icon className="w-5 h-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card className="shadow-sm">
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search users..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-xs font-semibold text-muted-foreground">Filter by:</span>
              <Select value={filterBy} onValueChange={v => { setFilterBy(v); setSelectedFilters([]); setPage(1); }}>
                <SelectTrigger className="w-[130px] h-9"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="role">Role</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-xs font-semibold text-muted-foreground">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[120px] h-9"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="role">Role</SelectItem>
                  <SelectItem value="projects">Projects</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {filterBy !== "all" && filterOptions[filterBy] && (
            <div className="flex flex-wrap gap-2">
              {filterOptions[filterBy].map(opt => (
                <label key={opt} className="flex items-center gap-1.5 text-sm cursor-pointer">
                  <Checkbox checked={selectedFilters.includes(opt)} onCheckedChange={() => toggleFilter(opt)} />
                  <span className="text-xs font-medium">{opt}</span>
                </label>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="shadow-md hidden md:block">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="font-bold">User</TableHead>
                <TableHead className="font-bold">Email</TableHead>
                <TableHead className="font-bold">Role</TableHead>
                <TableHead className="font-bold">Projects</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="font-bold">Last Login</TableHead>
                <TableHead className="font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map(u => {
                const avatarColor = getAvatarColor(u.name);
                return (
                  <TableRow key={u.id} className="hover:bg-muted/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full ${avatarColor.bg} ${avatarColor.text} flex items-center justify-center text-xs font-bold shadow-sm`}>
                          {getInitials(u.name)}
                        </div>
                        <span className="text-sm font-semibold">{u.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                    <TableCell>
                      <Badge className={`text-[10px] border-0 font-bold ${ROLE_BADGE_COLORS[u.role] || 'bg-gray-100 text-gray-600'}`}>
                        {u.role}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm font-semibold">{u.projects}</TableCell>
                    <TableCell>
                      <Badge className={`text-[10px] border-0 font-bold ${STATUS_COLORS[u.status] || ''}`}>
                        {u.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{u.lastLogin}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Proxy Login" onClick={() => openProxy(u)}>
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <PermissionGate permission="Edit_users">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(u)}><Edit className="w-3.5 h-3.5" /></Button>
                        </PermissionGate>
                        <PermissionGate permission="Delete_users">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteConfirm(u.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                        </PermissionGate>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {paginated.map(u => {
          const avatarColor = getAvatarColor(u.name);
          return (
            <Card key={u.id} className="shadow-md">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${avatarColor.bg} ${avatarColor.text} flex items-center justify-center text-sm font-bold`}>
                      {getInitials(u.name)}
                    </div>
                    <div>
                      <p className="text-sm font-bold">{u.name}</p>
                      <p className="text-xs text-muted-foreground">{u.email}</p>
                    </div>
                  </div>
                  <Badge className={`text-[10px] border-0 font-bold ${STATUS_COLORS[u.status]}`}>{u.status}</Badge>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                  <Badge className={`text-[10px] border-0 ${ROLE_BADGE_COLORS[u.role] || ''}`}>{u.role}</Badge>
                  <span className="font-semibold">{u.projects} projects</span>
                </div>
                <div className="flex gap-1">
                  <Button variant="outline" size="sm" onClick={() => openProxy(u)}><Eye className="w-3 h-3 mr-1" />View</Button>
                  <PermissionGate permission="Edit_users">
                    <Button variant="outline" size="sm" onClick={() => openEdit(u)}>Edit</Button>
                  </PermissionGate>
                  <PermissionGate permission="Delete_users">
                    <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteConfirm(u.id)}>Delete</Button>
                  </PermissionGate>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <AdvancedPagination page={page} totalPages={totalPages} totalItems={filtered.length} perPage={perPage} onPageChange={setPage} onPerPageChange={setPerPage} />

      {/* Invite User Dialog - Email only */}
      <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display font-bold">Invite New User</DialogTitle>
            <p className="text-xs text-muted-foreground mt-1">Send a signup invitation link to the user's email address</p>
          </DialogHeader>
          {!inviteSent ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-bold mb-1 block">Email Address <span className="text-destructive">*</span></label>
                <Input
                  type="email"
                  value={inviteEmail}
                  onChange={e => setInviteEmail(e.target.value)}
                  placeholder="user@example.com"
                />
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowInviteDialog(false)}>Cancel</Button>
                <Button onClick={sendInvite} disabled={!inviteEmail.trim() || inviteSending}>
                  {inviteSending ? <><Loader2 className="w-4 h-4 mr-1 animate-spin" />Sending...</> : <><Mail className="w-4 h-4 mr-1" />Send Invite</>}
                </Button>
              </DialogFooter>
            </div>
          ) : (
            <div className="text-center space-y-4 py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto">
                {inviteMethod === 'email' ? (
                  <Mail className="w-8 h-8 text-emerald-600" />
                ) : (
                  <Link2 className="w-8 h-8 text-emerald-600" />
                )}
              </div>
              <div>
                <p className="font-bold text-foreground">
                  {inviteMethod === 'email' ? 'Invitation Email Sent!' : 'Invitation Link Ready!'}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {inviteMethod === 'email'
                    ? <>Email sent to <span className="font-semibold text-foreground">{inviteEmail}</span>. You can also share the link below.</>
                    : <>Share this signup link with <span className="font-semibold text-foreground">{inviteEmail}</span></>
                  }
                </p>
              </div>
              {/* Copyable signup link */}
              <div className="bg-muted rounded-lg p-3 text-left">
                <label className="text-xs font-bold text-muted-foreground block mb-1">Signup Link</label>
                <div className="flex items-center gap-2">
                  <code className="text-xs bg-background px-2 py-1.5 rounded border flex-1 break-all select-all">
                    {inviteLink}
                  </code>
                  <Button size="sm" variant="outline" onClick={copyLink} className="shrink-0">
                    {linkCopied ? <CheckCheck className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              {inviteMethod === 'link-only' && (
                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-3 text-left border border-amber-200 dark:border-amber-800">
                  <p className="text-xs text-amber-700 dark:text-amber-300 font-semibold">⚡ EmailJS not configured</p>
                  <p className="text-[10px] text-amber-600 dark:text-amber-400 mt-0.5">
                    To send real emails, configure EmailJS credentials in <code className="bg-amber-100 dark:bg-amber-900/40 px-1 rounded">src/services/email.service.ts</code>
                  </p>
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                The user will open this link, fill their details, and appear in your list with <Badge className="bg-amber-100 text-amber-700 text-[10px]">Pending</Badge> status.
              </p>
              <Button variant="outline" onClick={() => setShowInviteDialog(false)}>Done</Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display font-bold">Edit User</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] px-1 pb-1 overflow-y-auto scrollbar-themed">
            <div>
              <label className="text-sm font-bold mb-1 block">Full Name <span className="text-destructive">*</span></label>
              <Input value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-bold mb-1 block">Email <span className="text-destructive">*</span></label>
              <Input type="email" value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-bold mb-1 block">Mobile Number</label>
              <Input value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-bold mb-1 block">Role <span className="text-destructive">*</span></label>
              <Select value={formData.role} onValueChange={v => setFormData(f => ({ ...f, role: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {roles.map(r => <SelectItem key={r.id} value={r.name}>{r.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-bold mb-1 block">Status</label>
              <Select value={formData.status} onValueChange={v => setFormData(f => ({ ...f, status: v as any }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {editError && (
              <p className="text-sm text-destructive font-medium bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{editError}</p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
            <Button onClick={saveUser} disabled={!formData.name.trim() || !formData.email.trim()}>
              Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-display font-bold">Confirm Delete</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete this user? This action cannot be undone.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => deleteUser(deleteConfirm!)}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Users;
