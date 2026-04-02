import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { platforms as allPlatforms } from '@/data/mockData';
import { Search, Plus, Edit, Trash2, Globe } from 'lucide-react';
import type { Platform } from '@/data/mockData';
import AdvancedPagination from '@/components/shared/AdvancedPagination';
import PermissionGate from '@/components/shared/PermissionGate';
import { usePermissions } from '@/hooks/usePermissions';

const Platforms = () => {
  const [platList, setPlatList] = useState(allPlatforms);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showDialog, setShowDialog] = useState(false);
  const [editPlat, setEditPlat] = useState<Platform | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const { canView } = usePermissions();

  const [formData, setFormData] = useState({ name: '', description: '', status: 'Connected' as 'Connected' | 'Disconnected' | 'Expiring' });

  let filtered = platList.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'projects') return b.projects - a.projects;
    if (sortBy === 'status') return a.status.localeCompare(b.status);
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const openCreate = () => { setEditPlat(null); setFormData({ name: '', description: '', status: 'Connected' }); setShowDialog(true); };
  const openEdit = (p: Platform) => { setEditPlat(p); setFormData({ name: p.name, description: p.channels.join(', '), status: p.status }); setShowDialog(true); };

  const savePlat = () => {
    if (editPlat) {
      setPlatList(prev => prev.map(p => p.id === editPlat.id ? { ...p, name: formData.name, channels: formData.description.split(',').map(c => c.trim()).filter(Boolean), status: formData.status } : p));
    } else {
      const np: Platform = { id: String(Date.now()), name: formData.name, icon: formData.name[0]?.toUpperCase() || 'P', channels: formData.description.split(',').map(c => c.trim()).filter(Boolean), status: formData.status, projects: 0, spendMTD: '₹0', avgROAS: '0x', color: 'hsl(var(--primary))' };
      setPlatList(prev => [...prev, np]);
    }
    setShowDialog(false);
  };

  const deletePlat = (id: string) => { setPlatList(prev => prev.filter(p => p.id !== id)); setDeleteConfirm(null); };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Platform Management</h1>
          <p className="text-sm text-muted-foreground">Manage advertising platforms</p>
        </div>
        <PermissionGate permission="Edit_platforms">
          <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Add Platform</Button>
        </PermissionGate>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Platforms', value: platList.length },
          { label: 'Active', value: platList.filter(p => p.status === 'Connected').length },
          { label: 'Expiring', value: platList.filter(p => p.status === 'Expiring').length },
          { label: 'Disconnected', value: platList.filter(p => p.status === 'Disconnected').length },
        ].map((s, i) => (
          <Card key={i}><CardContent className="p-4 text-center"><p className="text-2xl font-display font-bold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></CardContent></Card>
        ))}
      </div>

      {/* Search & Sort */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search platforms..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[150px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="projects">Projects</SelectItem>
                <SelectItem value="status">Status</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Platform</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Projects</TableHead>
                <TableHead>Spend MTD</TableHead>
                <TableHead>Avg ROAS</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map(p => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">{p.icon}</div>
                      <span className="font-medium">{p.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{p.channels.join(', ')}</TableCell>
                  <TableCell className="text-sm">{p.projects}</TableCell>
                  <TableCell className="text-sm font-medium">{p.spendMTD}</TableCell>
                  <TableCell className="text-sm font-medium">{p.avgROAS}</TableCell>
                  <TableCell>
                    <Badge variant={p.status === 'Connected' ? 'default' : p.status === 'Expiring' ? 'secondary' : 'destructive'}>{p.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <PermissionGate permission="Edit_platforms">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(p)}><Edit className="w-3.5 h-3.5" /></Button>
                      </PermissionGate>
                      <PermissionGate permission="Delete_platforms">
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
        <DialogContent>
          <DialogHeader><DialogTitle>{editPlat ? 'Edit Platform' : 'Add Platform'}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><label className="text-sm font-medium mb-1 block">Platform Name *</label><Input value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} /></div>
            <div>
              <label className="text-sm font-medium mb-1 block">Status</label>
              <Select value={formData.status} onValueChange={v => setFormData(f => ({ ...f, status: v as any }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Connected">Active</SelectItem>
                  <SelectItem value="Disconnected">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div><label className="text-sm font-medium mb-1 block">Description (channels, comma-separated)</label><Textarea value={formData.description} onChange={e => setFormData(f => ({ ...f, description: e.target.value }))} /></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={savePlat}>{editPlat ? 'Update' : 'Add'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Confirm Delete</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete this platform?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => deletePlat(deleteConfirm!)}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Platforms;
