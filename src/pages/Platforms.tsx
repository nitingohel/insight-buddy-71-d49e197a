import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { platforms as allPlatforms } from '@/data/mockData';
import { Search, Plus, Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Platform } from '@/data/mockData';

const Platforms = () => {
  const [platList, setPlatList] = useState(allPlatforms);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showDialog, setShowDialog] = useState(false);
  const [editPlat, setEditPlat] = useState<Platform | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 4;

  const [formData, setFormData] = useState({ name: '', channels: '', status: 'Connected' as 'Connected' | 'Disconnected' | 'Expiring' });

  let filtered = platList.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'projects') return b.projects - a.projects;
    if (sortBy === 'status') return a.status.localeCompare(b.status);
    return 0;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const openCreate = () => { setEditPlat(null); setFormData({ name: '', channels: '', status: 'Connected' }); setShowDialog(true); };
  const openEdit = (p: Platform) => { setEditPlat(p); setFormData({ name: p.name, channels: p.channels.join(', '), status: p.status }); setShowDialog(true); };
  const savePlat = () => {
    if (editPlat) {
      setPlatList(prev => prev.map(p => p.id === editPlat.id ? { ...p, name: formData.name, channels: formData.channels.split(',').map(c => c.trim()), status: formData.status } : p));
    } else {
      const np: Platform = { id: String(Date.now()), name: formData.name, icon: formData.name[0], channels: formData.channels.split(',').map(c => c.trim()), status: formData.status, projects: 0, spendMTD: '₹0', avgROAS: '0x', color: 'hsl(var(--primary))' };
      setPlatList(prev => [...prev, np]);
    }
    setShowDialog(false);
  };
  const deletePlat = (id: string) => { setPlatList(prev => prev.filter(p => p.id !== id)); setDeleteConfirm(null); };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Platforms</h1>
          <p className="text-sm text-muted-foreground">Manage advertising platforms and budget allocations</p>
        </div>
        <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Add Platform</Button>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search platforms..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {paginated.map(p => (
          <Card key={p.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-lg font-bold">{p.icon}</div>
                  <div>
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.channels.join(', ')}</p>
                  </div>
                </div>
                <Badge variant={p.status === 'Connected' ? 'default' : p.status === 'Expiring' ? 'secondary' : 'destructive'}>{p.status}</Badge>
              </div>
              {p.tokenExpiry && (
                <div className="bg-warning/10 text-warning-foreground text-xs p-2 rounded mb-3">⚠ Token expires in {p.tokenExpiry}</div>
              )}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div><p className="text-xs text-muted-foreground">Projects</p><p className="font-semibold">{p.projects}</p></div>
                <div><p className="text-xs text-muted-foreground">Spend MTD</p><p className="font-semibold">{p.spendMTD}</p></div>
                <div><p className="text-xs text-muted-foreground">Avg ROAS</p><p className="font-semibold">{p.avgROAS}</p></div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" onClick={() => openEdit(p)}><Edit className="w-3.5 h-3.5 mr-1" />Manage</Button>
                <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteConfirm(p.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-1">
        <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}><ChevronLeft className="w-4 h-4" /></Button>
        {Array.from({ length: totalPages }, (_, i) => (
          <Button key={i} variant={page === i + 1 ? 'default' : 'outline'} size="sm" className="w-8 h-8" onClick={() => setPage(i + 1)}>{i + 1}</Button>
        ))}
        <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}><ChevronRight className="w-4 h-4" /></Button>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editPlat ? 'Edit Platform' : 'Add Platform'}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><label className="text-sm font-medium mb-1 block">Platform Name</label><Input value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} /></div>
            <div><label className="text-sm font-medium mb-1 block">Channels (comma-separated)</label><Input value={formData.channels} onChange={e => setFormData(f => ({ ...f, channels: e.target.value }))} /></div>
            <div>
              <label className="text-sm font-medium mb-1 block">Status</label>
              <Select value={formData.status} onValueChange={v => setFormData(f => ({ ...f, status: v as any }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent><SelectItem value="Connected">Connected</SelectItem><SelectItem value="Disconnected">Disconnected</SelectItem></SelectContent>
              </Select>
            </div>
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
