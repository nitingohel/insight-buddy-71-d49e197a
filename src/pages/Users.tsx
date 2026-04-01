import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { users as allUsers, platforms } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Search, Plus, Download, Edit, Trash2, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import type { User } from '@/data/mockData';

const Users = () => {
  const [userList, setUserList] = useState(allUsers);
  const [search, setSearch] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [filterValue, setFilterValue] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [page, setPage] = useState(1);
  const [showDialog, setShowDialog] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const { proxyLogin } = useAuth();
  const perPage = 8;

  const [formData, setFormData] = useState({ name: '', email: '', role: 'Media Buyer', status: 'Active' as 'Active' | 'Inactive' | 'Pending' });

  let filtered = userList.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    if (filterBy === 'platform') {
      // dummy filter
      return matchSearch;
    }
    if (filterBy === 'role' && filterValue !== 'all') return matchSearch && u.role === filterValue;
    if (filterBy === 'status' && filterValue !== 'all') return matchSearch && u.status === filterValue;
    return matchSearch;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'role') return a.role.localeCompare(b.role);
    if (sortBy === 'projects') return b.projects - a.projects;
    return 0;
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);
  const stats = { total: userList.length, active: userList.filter(u => u.status === 'Active').length, inactive: userList.filter(u => u.status === 'Inactive').length, pending: userList.filter(u => u.status === 'Pending').length };

  const openCreate = () => { setEditUser(null); setFormData({ name: '', email: '', role: 'Media Buyer', status: 'Active' }); setShowDialog(true); };
  const openEdit = (u: User) => { setEditUser(u); setFormData({ name: u.name, email: u.email, role: u.role, status: u.status }); setShowDialog(true); };
  const saveUser = () => {
    if (editUser) {
      setUserList(prev => prev.map(u => u.id === editUser.id ? { ...u, ...formData } : u));
    } else {
      const newUser: User = { id: String(Date.now()), ...formData, avatar: formData.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2), projects: 0, lastLogin: 'Never', phone: '', department: '' };
      setUserList(prev => [...prev, newUser]);
    }
    setShowDialog(false);
  };
  const deleteUser = (id: string) => { setUserList(prev => prev.filter(u => u.id !== id)); setDeleteConfirm(null); };

  const exportCSV = () => {
    const csv = ['Name,Email,Role,Projects,Status,Last Login', ...filtered.map(u => `${u.name},${u.email},${u.role},${u.projects},${u.status},${u.lastLogin}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'users.csv'; a.click();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">User Management</h1>
          <p className="text-sm text-muted-foreground">Manage team members, roles and access permissions</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={exportCSV}><Download className="w-4 h-4 mr-1" />Export CSV</Button>
          <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Create User</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Users', value: stats.total },
          { label: 'Active', value: stats.active },
          { label: 'Inactive', value: stats.inactive },
          { label: 'Pending Invite', value: stats.pending },
        ].map((s, i) => (
          <Card key={i}><CardContent className="p-4 text-center"><p className="text-2xl font-display font-bold">{s.value}</p><p className="text-xs text-muted-foreground">{s.label}</p></CardContent></Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search users..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
            </div>
            <Select value={filterBy} onValueChange={v => { setFilterBy(v); setFilterValue('all'); setPage(1); }}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Filter by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="role">Role</SelectItem>
                <SelectItem value="status">Status</SelectItem>
                <SelectItem value="platform">Platform</SelectItem>
              </SelectContent>
            </Select>
            {filterBy === 'role' && (
              <Select value={filterValue} onValueChange={v => { setFilterValue(v); setPage(1); }}>
                <SelectTrigger className="w-[160px]"><SelectValue placeholder="Select role" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="Super Admin">Super Admin</SelectItem>
                  <SelectItem value="Account Manager">Account Manager</SelectItem>
                  <SelectItem value="Media Buyer">Media Buyer</SelectItem>
                  <SelectItem value="Data Analyst">Data Analyst</SelectItem>
                </SelectContent>
              </Select>
            )}
            {filterBy === 'status' && (
              <Select value={filterValue} onValueChange={v => { setFilterValue(v); setPage(1); }}>
                <SelectTrigger className="w-[140px]"><SelectValue placeholder="Select status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            )}
            {filterBy === 'platform' && (
              <Select value={filterValue} onValueChange={v => { setFilterValue(v); setPage(1); }}>
                <SelectTrigger className="w-[160px]"><SelectValue placeholder="Select platform" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Platforms</SelectItem>
                  {platforms.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            )}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[130px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="role">Role</SelectItem>
                <SelectItem value="projects">Projects</SelectItem>
              </SelectContent>
            </Select>
          </div>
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
                <TableHead>Projects</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Login</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map(u => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">{u.avatar}</div>
                      <button onClick={() => proxyLogin(u.id)} className="text-sm font-medium hover:text-primary hover:underline">{u.name}</button>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{u.email}</TableCell>
                  <TableCell><Badge variant="outline">{u.role}</Badge></TableCell>
                  <TableCell className="text-sm">{u.projects}</TableCell>
                  <TableCell>
                    <Badge variant={u.status === 'Active' ? 'default' : u.status === 'Pending' ? 'secondary' : 'destructive'}>
                      {u.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">{u.lastLogin}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => proxyLogin(u.id)}><Eye className="w-3.5 h-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(u)}><Edit className="w-3.5 h-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteConfirm(u.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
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
        {paginated.map(u => (
          <Card key={u.id}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">{u.avatar}</div>
                  <div>
                    <button onClick={() => proxyLogin(u.id)} className="text-sm font-medium hover:text-primary">{u.name}</button>
                    <p className="text-xs text-muted-foreground">{u.email}</p>
                  </div>
                </div>
                <Badge variant={u.status === 'Active' ? 'default' : 'secondary'}>{u.status}</Badge>
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{u.role}</span><span>{u.projects} projects</span>
              </div>
              <div className="flex gap-1 mt-2">
                <Button variant="outline" size="sm" onClick={() => openEdit(u)}>Edit</Button>
                <Button variant="outline" size="sm" className="text-destructive" onClick={() => setDeleteConfirm(u.id)}>Delete</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Showing {paginated.length} of {filtered.length} users</p>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p - 1)}><ChevronLeft className="w-4 h-4" /></Button>
          {Array.from({ length: totalPages }, (_, i) => (
            <Button key={i} variant={page === i + 1 ? 'default' : 'outline'} size="sm" className="w-8 h-8" onClick={() => setPage(i + 1)}>{i + 1}</Button>
          )).slice(0, 5)}
          <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(p => p + 1)}><ChevronRight className="w-4 h-4" /></Button>
        </div>
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editUser ? 'Edit User' : 'Create New User'}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><label className="text-sm font-medium mb-1 block">Full Name</label><Input value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} /></div>
            <div><label className="text-sm font-medium mb-1 block">Email</label><Input value={formData.email} onChange={e => setFormData(f => ({ ...f, email: e.target.value }))} /></div>
            <div>
              <label className="text-sm font-medium mb-1 block">Role</label>
              <Select value={formData.role} onValueChange={v => setFormData(f => ({ ...f, role: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Super Admin">Super Admin</SelectItem>
                  <SelectItem value="Account Manager">Account Manager</SelectItem>
                  <SelectItem value="Media Buyer">Media Buyer</SelectItem>
                  <SelectItem value="Data Analyst">Data Analyst</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Status</label>
              <Select value={formData.status} onValueChange={v => setFormData(f => ({ ...f, status: v as any }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={saveUser}>{editUser ? 'Update' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Confirm Delete</DialogTitle></DialogHeader>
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
