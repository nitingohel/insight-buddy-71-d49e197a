import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { projects as allProjects, users, platforms } from '@/data/mockData';
import { Search, Plus, Edit, Trash2, Eye, Download } from 'lucide-react';
import type { Project } from '@/data/mockData';
import AdvancedPagination from '@/components/shared/AdvancedPagination';
import PermissionGate from '@/components/shared/PermissionGate';

const Projects = () => {
  const navigate = useNavigate();
  const [projectList, setProjectList] = useState(allProjects);
  const [search, setSearch] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('name');
  const [spendRange, setSpendRange] = useState([0, 100]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [showDialog, setShowDialog] = useState(false);
  const [editProject, setEditProject] = useState<Project | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const [formData, setFormData] = useState({ name: '', client: '', type: 'Real Estate', manager: '', budget: '', status: 'Active' as Project['status'], country: 'India', description: '' });

  const filterOptions: Record<string, string[]> = {
    status: ['Active', 'On Hold', 'Completed', 'Budget Warning'],
    type: [...new Set(projectList.map(p => p.type))],
    manager: [...new Set(projectList.map(p => p.manager))],
    country: [...new Set(projectList.map(p => p.country))],
    client: [...new Set(projectList.map(p => p.client))],
  };

  const toggleFilter = (val: string) => {
    setSelectedFilters(prev => prev.includes(val) ? prev.filter(f => f !== val) : [...prev, val]);
    setPage(1);
  };

  const filtered = useMemo(() => {
    let list = projectList.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.client.toLowerCase().includes(search.toLowerCase());
      const matchSpend = p.budgetUsed >= spendRange[0] && p.budgetUsed <= spendRange[1];
      if (!matchSearch || !matchSpend) return false;
      if (filterBy !== 'all' && selectedFilters.length > 0) {
        if (filterBy === 'status') return selectedFilters.includes(p.status);
        if (filterBy === 'type') return selectedFilters.includes(p.type);
        if (filterBy === 'manager') return selectedFilters.includes(p.manager);
        if (filterBy === 'country') return selectedFilters.includes(p.country);
        if (filterBy === 'client') return selectedFilters.includes(p.client);
      }
      return true;
    });
    return [...list].sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'budget') return b.budgetUsed - a.budgetUsed;
      if (sortBy === 'status') return a.status.localeCompare(b.status);
      if (sortBy === 'created') return b.createdAt.localeCompare(a.createdAt);
      return 0;
    });
  }, [projectList, search, filterBy, selectedFilters, sortBy, spendRange]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const stats = { total: projectList.length, active: projectList.filter(p => p.status === 'Active').length, onHold: projectList.filter(p => p.status === 'On Hold').length, warning: projectList.filter(p => p.status === 'Budget Warning').length };

  const openCreate = () => { setEditProject(null); setFormData({ name: '', client: '', type: 'Real Estate', manager: '', budget: '', status: 'Active', country: 'India', description: '' }); setShowDialog(true); };
  const openEdit = (p: Project) => { setEditProject(p); setFormData({ name: p.name, client: p.client, type: p.type, manager: p.manager, budget: p.budget, status: p.status, country: p.country, description: '' }); setShowDialog(true); };

  const saveProject = () => {
    if (editProject) {
      setProjectList(prev => prev.map(p => p.id === editProject.id ? { ...p, ...formData } : p));
    } else {
      const np: Project = { id: String(Date.now()), ...formData, platforms: [], budgetUsed: 0, spend: '₹0', revenue: '₹0', leads: 0, cpl: '₹0', roas: '0x', createdAt: new Date().toISOString().split('T')[0], updatedAt: new Date().toISOString().split('T')[0] };
      setProjectList(prev => [...prev, np]);
    }
    setShowDialog(false);
  };

  const deleteProject = (id: string) => { setProjectList(prev => prev.filter(p => p.id !== id)); setDeleteConfirm(null); };

  const exportCSV = () => {
    const csv = ['Name,Client,Type,Country,Manager,Budget,Status,Spend,Revenue,Leads', ...filtered.map(p => `${p.name},${p.client},${p.type},${p.country},${p.manager},${p.budget},${p.status},${p.spend},${p.revenue},${p.leads}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'projects.csv'; a.click();
  };

  const statusColor = (s: string) => {
    switch (s) { case 'Active': return 'default'; case 'On Hold': return 'secondary'; case 'Budget Warning': return 'destructive'; default: return 'outline'; }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Projects</h1>
          <p className="text-sm text-muted-foreground">{stats.total} campaigns across all platforms</p>
        </div>
        <div className="flex gap-2">
          <PermissionGate permission="Export_performance_entries">
            <Button variant="outline" size="sm" onClick={exportCSV}><Download className="w-4 h-4 mr-1" />Export CSV</Button>
          </PermissionGate>
          <PermissionGate permission="Create_projects">
            <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Create Project</Button>
          </PermissionGate>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[{ l: 'Total', v: stats.total }, { l: 'Active', v: stats.active }, { l: 'On Hold', v: stats.onHold }, { l: 'Budget Warning', v: stats.warning }].map((s, i) => (
          <Card key={i}><CardContent className="p-4 text-center"><p className="text-2xl font-display font-bold">{s.v}</p><p className="text-xs text-muted-foreground">{s.l}</p></CardContent></Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search projects, clients..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Filtered by:</span>
              <Select value={filterBy} onValueChange={v => { setFilterBy(v); setSelectedFilters([]); setPage(1); }}>
                <SelectTrigger className="w-[130px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                  <SelectItem value="type">Type</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="country">Country</SelectItem>
                  <SelectItem value="client">Client</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="budget">Budget %</SelectItem>
                  <SelectItem value="status">Status</SelectItem>
                  <SelectItem value="created">Created</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {filterBy !== 'all' && filterOptions[filterBy] && (
            <div className="flex flex-wrap gap-2">
              <span className="text-xs text-muted-foreground pt-1">Filter:</span>
              {filterOptions[filterBy].map(opt => (
                <label key={opt} className="flex items-center gap-1.5 text-sm cursor-pointer">
                  <Checkbox checked={selectedFilters.includes(opt)} onCheckedChange={() => toggleFilter(opt)} />
                  <span>{opt}</span>
                </label>
              ))}
            </div>
          )}
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Spend Range Filter</label>
            <Slider value={spendRange} onValueChange={setSpendRange} max={100} step={5} className="max-w-xs" />
            <p className="text-xs text-muted-foreground mt-1">{spendRange[0]}% - {spendRange[1]}% budget used</p>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Country</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Assigned Users</TableHead>
                <TableHead>Budget</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Created</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map(p => (
                <TableRow key={p.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell><Badge variant="outline" className="text-xs">{p.type}</Badge></TableCell>
                  <TableCell className="text-sm">{p.country}</TableCell>
                  <TableCell className="text-sm">{p.client}</TableCell>
                  <TableCell className="text-sm">{p.manager}</TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <span className="text-sm">{p.budget}</span>
                      <Progress value={p.budgetUsed} className="h-1.5" />
                      <span className="text-[10px] text-muted-foreground">{p.budgetUsed}%</span>
                    </div>
                  </TableCell>
                  <TableCell><Badge variant={statusColor(p.status) as any}>{p.status}</Badge></TableCell>
                  <TableCell className="text-xs text-muted-foreground">{p.createdAt}</TableCell>
                  <TableCell onClick={e => e.stopPropagation()}>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => navigate(`/projects/${p.id}`)}><Eye className="w-3.5 h-3.5" /></Button>
                      <PermissionGate permission="Edit_projects">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(p)}><Edit className="w-3.5 h-3.5" /></Button>
                      </PermissionGate>
                      <PermissionGate permission="Delete_projects">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteConfirm(p.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                      </PermissionGate>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AdvancedPagination page={page} totalPages={totalPages} totalItems={filtered.length} perPage={perPage} onPageChange={setPage} onPerPageChange={setPerPage} />

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{editProject ? 'Edit Project' : 'Create New Project'}</DialogTitle></DialogHeader>
          <div className="space-y-4 max-h-[60vh] overflow-y-auto">
            <div><label className="text-sm font-medium mb-1 block">Project Name *</label><Input value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} /></div>
            <div><label className="text-sm font-medium mb-1 block">Client *</label><Input value={formData.client} onChange={e => setFormData(f => ({ ...f, client: e.target.value }))} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Type</label>
                <Select value={formData.type} onValueChange={v => setFormData(f => ({ ...f, type: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{['Real Estate', 'Healthcare', 'Education', 'E-commerce', 'Finance', 'Lead Gen'].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Country</label>
                <Select value={formData.country} onValueChange={v => setFormData(f => ({ ...f, country: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{['India', 'UAE', 'US', 'UK', 'United Kingdom'].map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div><label className="text-sm font-medium mb-1 block">Manager</label><Input value={formData.manager} onChange={e => setFormData(f => ({ ...f, manager: e.target.value }))} /></div>
            <div><label className="text-sm font-medium mb-1 block">Budget</label><Input value={formData.budget} onChange={e => setFormData(f => ({ ...f, budget: e.target.value }))} placeholder="₹5L" /></div>
            <div>
              <label className="text-sm font-medium mb-1 block">Status</label>
              <Select value={formData.status} onValueChange={v => setFormData(f => ({ ...f, status: v as any }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{['Active', 'On Hold', 'Completed'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={saveProject}>{editProject ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Confirm Delete</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete this project?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => deleteProject(deleteConfirm!)}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Projects;
