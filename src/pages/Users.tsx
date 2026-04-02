import { useState, useMemo } from "react";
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
import { Search, Plus, Download, Edit, Trash2, Eye, ArrowLeft, TrendingUp, FolderKanban } from "lucide-react";
import SwitchUserDropdown from "@/components/shared/SwitchUserDropdown";
import PermissionGate from "@/components/shared/PermissionGate";
import type { User } from "@/data/mockData";
import AdvancedPagination from "@/components/shared/AdvancedPagination";
import GlassTabs from "@/components/shared/GlassTabs";
import { ResponsiveContainer, ComposedChart, Line, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const ALL_PERMISSIONS = [
  "View_dashboard",
  "View_users",
  "Create_users",
  "Edit_users",
  "View_roles",
  "Create_roles",
  "Edit_roles",
  "View_projects",
  "Create_projects",
  "Edit_projects",
  "Delete_projects",
  "View_platforms",
  "View_performance_entries",
  "Create_performance_entries",
  "Edit_performance_entries",
  "Delete_performance_entries",
  "Team_spend",
  "Spend_chart",
  "Spend_chart_report",
  "Platform_spend_report",
  "Monthly_spend",
  "Quarterly_spend_report",
  "Project_spend_report",
  "Export_performance_entries",
  "Import_performance_entries",
  "Team_spend_report",
  "View_reports",
];

const Users = () => {
  const [userList, setUserList] = useState(allUsers);
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("all");
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("name");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [showDialog, setShowDialog] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [proxyView, setProxyView] = useState<User | null>(null);
  const [proxyTab, setProxyTab] = useState("report");
  const [metricsFilter, setMetricsFilter] = useState("all");
  const { proxyLogin } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    role: "Media Buyer",
    status: "Active" as "Active" | "Inactive" | "Pending",
  });

  const filterOptions: Record<string, string[]> = {
    role: ["Super Admin", "Account Manager", "Media Buyer", "Data Analyst"],
    status: ["Active", "Inactive", "Pending"],
    platform: platforms.map((p) => p.name),
  };

  const toggleFilter = (val: string) => {
    setSelectedFilters((prev) => (prev.includes(val) ? prev.filter((f) => f !== val) : [...prev, val]));
    setPage(1);
  };

  let filtered = useMemo(() => {
    let list = userList.filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()),
    );
    if (filterBy !== "all" && selectedFilters.length > 0) {
      if (filterBy === "role") list = list.filter((u) => selectedFilters.includes(u.role));
      if (filterBy === "status") list = list.filter((u) => selectedFilters.includes(u.status));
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
    active: userList.filter((u) => u.status === "Active").length,
    inactive: userList.filter((u) => u.status === "Inactive").length,
    pending: userList.filter((u) => u.status === "Pending").length,
  };

  const openCreate = () => {
    setEditUser(null);
    setFormData({
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      phone: "",
      role: "Media Buyer",
      status: "Active",
    });
    setShowDialog(true);
  };
  const openEdit = (u: User) => {
    setEditUser(u);
    setFormData({
      name: u.name,
      email: u.email,
      password: "",
      confirmPassword: "",
      phone: u.phone || "",
      role: u.role,
      status: u.status,
    });
    setShowDialog(true);
  };

  const saveUser = () => {
    if (editUser) {
      setUserList((prev) =>
        prev.map((u) =>
          u.id === editUser.id
            ? {
                ...u,
                name: formData.name,
                email: formData.email,
                role: formData.role,
                status: formData.status,
                phone: formData.phone,
              }
            : u,
        ),
      );
    } else {
      const newUser: User = {
        id: String(Date.now()),
        name: formData.name,
        email: formData.email,
        role: formData.role,
        status: formData.status,
        avatar: formData.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2),
        projects: 0,
        lastLogin: "Never",
        phone: formData.phone,
        department: "",
      };
      setUserList((prev) => [...prev, newUser]);
    }
    setShowDialog(false);
  };

  const deleteUser = (id: string) => {
    setUserList((prev) => prev.filter((u) => u.id !== id));
    setDeleteConfirm(null);
  };

  const exportCSV = () => {
    const csv = [
      "Name,Email,Role,Projects,Status,Last Login,Phone",
      ...filtered.map(
        (u) => `${u.name},${u.email},${u.role},${u.projects},${u.status},${u.lastLogin},${u.phone || ""}`,
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "users.csv";
    a.click();
  };

  const openProxy = (u: User) => {
    setProxyView(u);
    setProxyTab("report");
  };

  // Proxy user data
  const proxyUserProjects = useMemo(() => {
    if (!proxyView) return [];
    return projects.filter((p) => p.manager === proxyView.name);
  }, [proxyView]);

  const proxyUserChartData = useMemo(() => {
    if (!proxyView) return [];
    const userData = chartData.userMonthlySpend.find((u) => u.name === proxyView.name);
    if (!userData) return chartData.performanceTrend;
    const months = [
      "Apr 2025",
      "May 2025",
      "Jun 2025",
      "Jul 2025",
      "Aug 2025",
      "Sep 2025",
      "Oct 2025",
      "Nov 2025",
      "Dec 2025",
      "Jan 2026",
      "Feb 2026",
      "Mar 2026",
    ];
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
        {/* Switch User Bar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-display font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground">Welcome back, {proxyView.name}!</p>
          </div>
          <SwitchUserDropdown
            currentProxyUser={proxyView}
            onSwitchUser={(u) => {
              setProxyView(u);
              setProxyTab("report");
            }}
            onBackToAdmin={() => setProxyView(null)}
          />
        </div>

        {/* Tabs */}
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
            {/* Metrics Filter */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-primary" /> Performance Metrics Chart
                  </h3>
                  <Select value={metricsFilter} onValueChange={setMetricsFilter}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Metrics</SelectItem>
                      <SelectItem value="spend">Spend</SelectItem>
                      <SelectItem value="revenue">Revenue</SelectItem>
                      <SelectItem value="leads">Leads/Conversion</SelectItem>
                      <SelectItem value="roas">ROAS</SelectItem>
                      <SelectItem value="cpa">CPA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <ResponsiveContainer width="100%" height={350}>
                  <ComposedChart data={proxyUserChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis
                      dataKey="month"
                      tick={{ fontSize: 11 }}
                      stroke="hsl(var(--muted-foreground))"
                      angle={-45}
                      textAnchor="end"
                      height={60}
                    />
                    <YAxis
                      yAxisId="left"
                      tick={{ fontSize: 11 }}
                      stroke="hsl(var(--muted-foreground))"
                      tickFormatter={(v: number) => `₹${(v / 100000).toFixed(0)}L`}
                    />
                    <YAxis
                      yAxisId="right"
                      orientation="right"
                      tick={{ fontSize: 11 }}
                      stroke="hsl(var(--muted-foreground))"
                    />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 8,
                      }}
                    />
                    <Legend />
                    {(metricsFilter === "all" || metricsFilter === "spend") && (
                      <Line
                        yAxisId="left"
                        type="monotone"
                        dataKey="spend"
                        stroke="hsl(var(--metric-spend))"
                        strokeWidth={2}
                        name="Spend (₹)"
                        dot={{ r: 3 }}
                      />
                    )}
                    {(metricsFilter === "all" || metricsFilter === "revenue") && (
                      <Area
                        yAxisId="left"
                        type="monotone"
                        dataKey="revenue"
                        fill="hsl(var(--metric-revenue) / 0.15)"
                        stroke="hsl(var(--metric-revenue))"
                        strokeWidth={2}
                        name="Revenue (₹)"
                      />
                    )}
                    {(metricsFilter === "all" || metricsFilter === "leads") && (
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="leads"
                        stroke="hsl(var(--metric-leads))"
                        strokeWidth={2}
                        name="Leads/Conversion"
                        dot={{ r: 3 }}
                      />
                    )}
                    {(metricsFilter === "all" || metricsFilter === "roas") && (
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="roas"
                        stroke="hsl(var(--metric-roas))"
                        strokeWidth={2}
                        name="ROAS"
                        dot={{ r: 3 }}
                      />
                    )}
                    {(metricsFilter === "all" || metricsFilter === "cpa") && (
                      <Line
                        yAxisId="right"
                        type="monotone"
                        dataKey="cpa"
                        stroke="hsl(var(--muted-foreground))"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="CPA (₹)"
                        dot={{ r: 2 }}
                      />
                    )}
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Metrics Table - Project Level */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" /> Performance Metrics Table (Project Level)
                </h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project Name</TableHead>
                      <TableHead className="text-right">Spend</TableHead>
                      <TableHead className="text-right">Revenue</TableHead>
                      <TableHead className="text-right">Leads/Conversion</TableHead>
                      <TableHead className="text-right">ROAS</TableHead>
                      <TableHead className="text-right">CPA</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {proxyUserProjects.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="text-primary font-medium">{p.name}</TableCell>
                        <TableCell className="text-right">{p.spend}</TableCell>
                        <TableCell className="text-right">{p.revenue}</TableCell>
                        <TableCell className="text-right">{p.leads.toLocaleString()}</TableCell>
                        <TableCell className="text-right">{p.roas}</TableCell>
                        <TableCell className="text-right">{p.cpl}</TableCell>
                      </TableRow>
                    ))}
                    <TableRow className="bg-muted/50 font-bold">
                      <TableCell>TOTALS</TableCell>
                      <TableCell className="text-right">
                        {proxyUserProjects
                          .reduce((a, p) => a + parseFloat(p.spend.replace(/[₹L,]/g, "")), 0)
                          .toFixed(1)}
                        L
                      </TableCell>
                      <TableCell className="text-right">
                        {proxyUserProjects
                          .reduce((a, p) => a + parseFloat(p.revenue.replace(/[₹L,]/g, "")), 0)
                          .toFixed(1)}
                        L
                      </TableCell>
                      <TableCell className="text-right">
                        {proxyUserProjects.reduce((a, p) => a + p.leads, 0).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        {(
                          proxyUserProjects.reduce((a, p) => a + parseFloat(p.roas), 0) /
                          (proxyUserProjects.length || 1)
                        ).toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        ₹
                        {Math.round(
                          proxyUserProjects.reduce((a, p) => a + parseFloat(p.cpl.replace("₹", "")), 0) /
                            (proxyUserProjects.length || 1),
                        )}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Last 12 Months */}
            <Card>
              <CardContent className="p-4 overflow-x-auto">
                <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                  📅 Last 12 Months: Apr 2025 - Mar 2026
                </h3>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project Name</TableHead>
                      {[
                        "Apr 2025",
                        "May 2025",
                        "Jun 2025",
                        "Jul 2025",
                        "Aug 2025",
                        "Sep 2025",
                        "Oct 2025",
                        "Nov 2025",
                        "Dec 2025",
                        "Jan 2026",
                        "Feb 2026",
                        "Mar 2026",
                      ].map((m) => (
                        <TableHead key={m} className="text-right text-xs">
                          {m}
                        </TableHead>
                      ))}
                      <TableHead className="text-right font-bold">Total Spend(₹)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {proxyUserProjects.map((p) => {
                      const pData = chartData.performanceTrend;
                      return (
                        <TableRow key={p.id}>
                          <TableCell className="text-primary font-medium whitespace-nowrap">{p.name}</TableCell>
                          {pData.map((m, i) => (
                            <TableCell key={i} className="text-right text-xs">
                              {((m.spend / projects.length) * (Math.random() * 0.5 + 0.75)).toFixed(2)}
                            </TableCell>
                          ))}
                          <TableCell className="text-right font-bold text-primary">{p.spend}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        )}

        {proxyTab === "project" && (
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <h3 className="font-display font-semibold text-primary">My Assigned Projects</h3>
                <Badge>{proxyUserProjects.length} Total Projects</Badge>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project Name</TableHead>
                    <TableHead>Client Name</TableHead>
                    <TableHead>Project Type</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Platforms</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {proxyUserProjects.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="font-medium">{p.name}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{p.client}</p>
                          <p className="text-xs text-muted-foreground">
                            {p.client.toLowerCase().replace(/\s/g, "")}@gmail.com
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="text-xs">
                          {p.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">📍 {p.country}</TableCell>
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">User Management</h1>
          <p className="text-sm text-muted-foreground">Manage team members, roles and access permissions</p>
        </div>
        <div className="flex gap-2">
          <PermissionGate permission="Export_performance_entries">
            <Button variant="outline" size="sm" onClick={exportCSV}>
              <Download className="w-4 h-4 mr-1" />
              Export CSV
            </Button>
          </PermissionGate>
          <PermissionGate permission="Create_users">
            <Button size="sm" onClick={openCreate}>
              <Plus className="w-4 h-4 mr-1" />
              Create User
            </Button>
          </PermissionGate>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Users", value: stats.total },
          { label: "Active", value: stats.active },
          { label: "Inactive", value: stats.inactive },
          { label: "Pending Invite", value: stats.pending },
        ].map((s, i) => (
          <Card key={i}>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-display font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="pl-10"
              />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Filtered by:</span>
              <Select
                value={filterBy}
                onValueChange={(v) => {
                  setFilterBy(v);
                  setSelectedFilters([]);
                  setPage(1);
                }}
              >
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Filter by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="role">Role</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                  <SelectItem value="platform">Platform</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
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
              <span className="text-xs text-muted-foreground pt-1">Filter:</span>
              {filterOptions[filterBy].map((opt) => (
                <label key={opt} className="flex items-center gap-1.5 text-sm cursor-pointer">
                  <Checkbox checked={selectedFilters.includes(opt)} onCheckedChange={() => toggleFilter(opt)} />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Table (desktop) */}
      <Card className="hidden md:block">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Projects</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                        {u.avatar}
                      </div>
                      <span className="text-sm font-medium">{u.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{u.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{u.role}</Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.phone || "-"}</TableCell>
                  <TableCell className="text-sm">{u.projects}</TableCell>
                  <TableCell>
                    <Badge
                      variant={u.status === "Active" ? "default" : u.status === "Pending" ? "secondary" : "destructive"}
                    >
                      {u.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.lastLogin}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-info"
                        title="Proxy Login"
                        onClick={() => openProxy(u)}
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </Button>
                      <PermissionGate permission="Edit_users">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(u)}>
                          <Edit className="w-3.5 h-3.5" />
                        </Button>
                      </PermissionGate>
                      <PermissionGate permission="Delete_users">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive"
                          onClick={() => setDeleteConfirm(u.id)}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </PermissionGate>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Card view (mobile) */}
      <div className="md:hidden space-y-3">
        {paginated.map((u) => (
          <Card key={u.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">
                    {u.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{u.name}</p>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </div>
                </div>
                <Badge variant={u.status === "Active" ? "default" : "secondary"}>{u.status}</Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
                <span>{u.role}</span>
                <span>{u.projects} projects</span>
              </div>
              <div className="flex gap-1">
                <Button variant="outline" size="sm" onClick={() => openProxy(u)}>
                  <Eye className="w-3 h-3 mr-1" />
                  View
                </Button>
                <PermissionGate permission="Edit_users">
                  <Button variant="outline" size="sm" onClick={() => openEdit(u)}>
                    Edit
                  </Button>
                </PermissionGate>
                <PermissionGate permission="Delete_users">
                  <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteConfirm(u.id)}>
                    Delete
                  </Button>
                </PermissionGate>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <AdvancedPagination
        page={page}
        totalPages={totalPages}
        totalItems={filtered.length}
        perPage={perPage}
        onPageChange={setPage}
        onPerPageChange={setPerPage}
      />

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editUser ? "Edit User" : "Create New User"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 max-h-[60vh] px-1 pb-1 overflow-y-auto">
            <div>
              <label className="text-sm font-medium mb-1 block">Full Name *</label>
              <Input value={formData.name} onChange={(e) => setFormData((f) => ({ ...f, name: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Email *</label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((f) => ({ ...f, email: e.target.value }))}
              />
            </div>
            {!editUser && (
              <>
                <div>
                  <label className="text-sm font-medium mb-1 block">Password *</label>
                  <Input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData((f) => ({ ...f, password: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1 block">Confirm Password *</label>
                  <Input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData((f) => ({ ...f, confirmPassword: e.target.value }))}
                  />
                </div>
              </>
            )}
            <div>
              <label className="text-sm font-medium mb-1 block">Mobile Number</label>
              <Input value={formData.phone} onChange={(e) => setFormData((f) => ({ ...f, phone: e.target.value }))} />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Role *</label>
              <Select value={formData.role} onValueChange={(v) => setFormData((f) => ({ ...f, role: v }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((r) => (
                    <SelectItem key={r.id} value={r.name}>
                      {r.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Status</label>
              <Select value={formData.status} onValueChange={(v) => setFormData((f) => ({ ...f, status: v as any }))}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancel
            </Button>
            <Button onClick={saveUser}>{editUser ? "Update" : "Create"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to delete this user? This action cannot be undone.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => deleteUser(deleteConfirm!)}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Users;
