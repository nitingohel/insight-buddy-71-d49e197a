import { useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { roles as allRoles } from '@/data/mockData';
import { Plus, Edit, Trash2, Shield, Eye } from 'lucide-react';
import type { Role } from '@/data/mockData';
import AdvancedPagination from '@/components/shared/AdvancedPagination';
import PermissionGate from '@/components/shared/PermissionGate';

const ALL_PERMISSIONS = [
  'View_dashboard', 'Manage_dashboard',
  'View_users', 'Create_users', 'Edit_users', 'Delete_users',
  'View_roles', 'Create_roles', 'Edit_roles', 'Delete_roles',
  'View_projects', 'Create_projects', 'Edit_projects', 'Delete_projects',
  'View_platforms', 'Edit_platforms', 'Delete_platforms',
  'View_performance_entries', 'Create_performance_entries', 'Edit_performance_entries', 'Delete_performance_entries',
  'Export_performance_entries', 'Import_performance_entries',
  'Team_spend', 'Spend_chart', 'Spend_chart_report', 'Platform_spend_report',
  'Monthly_spend', 'Quarterly_spend', 'Quarterly_spend_report', 'Project_spend_report',
  'Team_spend_report', 'View_reports', 'View_email_histories',
];

const permissionToModule = (perm: string) => {
  if (perm.includes('dashboard')) return 'Dashboard';
  if (perm.includes('users')) return 'Users';
  if (perm.includes('roles')) return 'Roles';
  if (perm.includes('projects')) return 'Projects';
  if (perm.includes('platforms')) return 'Platforms';
  if (perm.includes('performance') || perm.includes('Export') || perm.includes('Import')) return 'Performance';
  if (perm.includes('report') || perm.includes('spend') || perm.includes('chart') || perm.includes('email')) return 'Reports';
  return 'Other';
};

const Roles = () => {
  const [roleList, setRoleList] = useState<(Role & { detailedPermissions?: string[] })[]>(
    allRoles.map(r => ({
      ...r,
      detailedPermissions: Object.entries(r.permissions)
        .filter(([, v]) => v !== 'None')
        .map(([k]) => k)
    }))
  );
  const [showDialog, setShowDialog] = useState(false);
  const [editRole, setEditRole] = useState<typeof roleList[0] | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formPerms, setFormPerms] = useState<string[]>([]);
  const [selectedRoleId, setSelectedRoleId] = useState<string>('all');

  const openCreate = () => {
    setEditRole(null);
    setFormName('');
    setFormPerms([]);
    setShowDialog(true);
  };

  const openEdit = (r: typeof roleList[0]) => {
    setEditRole(r);
    setFormName(r.name);
    setFormPerms(r.detailedPermissions || []);
    setShowDialog(true);
  };

  const togglePerm = (perm: string) => {
    setFormPerms(prev => prev.includes(perm) ? prev.filter(p => p !== perm) : [...prev, perm]);
  };

  const saveRole = () => {
    const modules = ['Dashboard', 'Users', 'Roles', 'Platforms', 'Projects', 'Performance', 'Reports'];
    const permissions: Record<string, 'Full' | 'View' | 'None'> = {};
    modules.forEach(m => {
      const related = ALL_PERMISSIONS.filter(p => permissionToModule(p) === m);
      const selected = related.filter(p => formPerms.includes(p));
      if (selected.length === 0) permissions[m] = 'None';
      else if (selected.length === related.length) permissions[m] = 'Full';
      else permissions[m] = 'View';
    });

    if (editRole) {
      setRoleList(prev => prev.map(r => r.id === editRole.id ? { ...r, name: formName, permissions, detailedPermissions: formPerms } : r));
    } else {
      setRoleList(prev => [...prev, {
        id: String(Date.now()),
        name: formName,
        type: 'Custom' as const,
        userCount: 0,
        permissions,
        detailedPermissions: formPerms,
      }]);
    }
    setShowDialog(false);
  };

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  const deleteRole = (id: string) => { setRoleList(prev => prev.filter(r => r.id !== id)); setDeleteConfirm(null); };

  const displayedRoles = useMemo(() => {
    if (selectedRoleId === 'all') return roleList;
    return roleList.filter(r => r.id === selectedRoleId);
  }, [roleList, selectedRoleId]);

  const totalPages = Math.max(1, Math.ceil(displayedRoles.length / perPage));
  const paginatedRoles = displayedRoles.slice((page - 1) * perPage, page * perPage);

  const groupedPerms = ALL_PERMISSIONS.reduce((acc, p) => {
    const mod = permissionToModule(p);
    if (!acc[mod]) acc[mod] = [];
    acc[mod].push(p);
    return acc;
  }, {} as Record<string, string[]>);

  // Selected role for detail view
  const selectedRoleDetail = useMemo(() => {
    if (selectedRoleId === 'all') return null;
    return roleList.find(r => r.id === selectedRoleId) || null;
  }, [roleList, selectedRoleId]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Roles & Permissions</h1>
          <p className="text-sm text-muted-foreground">Define access levels for each role</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedRoleId} onValueChange={v => { setSelectedRoleId(v); setPage(1); }}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              {roleList.map(r => (
                <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <PermissionGate permission="Create_roles">
            <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Create Role</Button>
          </PermissionGate>
        </div>
      </div>

      {/* Selected Role Permission Detail — show ALL permissions with None */}
      {selectedRoleDetail && (
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-primary" />
                <div>
                  <h3 className="font-display font-semibold text-lg">{selectedRoleDetail.name}</h3>
                  <p className="text-xs text-muted-foreground">{selectedRoleDetail.type} Role — {selectedRoleDetail.userCount} user{selectedRoleDetail.userCount !== 1 ? 's' : ''}</p>
                </div>
              </div>
              <Badge variant={selectedRoleDetail.type === 'System' ? 'default' : 'secondary'}>{selectedRoleDetail.type}</Badge>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Object.entries(groupedPerms).map(([module, perms]) => (
                <div key={module} className="space-y-1.5">
                  <h4 className="text-xs font-semibold text-primary uppercase tracking-wider border-b border-primary/20 pb-1">{module}</h4>
                  {perms.map(perm => {
                    const hasIt = selectedRoleDetail.detailedPermissions?.includes(perm) ||
                      selectedRoleDetail.permissions[perm] === 'Full' ||
                      selectedRoleDetail.permissions[perm] === 'View';
                    const level = selectedRoleDetail.permissions[perm] || 'None';
                    return (
                      <div key={perm} className="flex items-center justify-between py-1 px-2 rounded bg-background/60">
                        <span className="text-[11px]">{perm.replace(/_/g, ' ')}</span>
                        <Badge
                          variant={hasIt ? 'default' : 'outline'}
                          className={`text-[9px] h-4 ${!hasIt ? 'text-muted-foreground opacity-50 border-destructive/30' : ''}`}
                        >
                          {hasIt ? (level === 'Full' ? 'Full' : level === 'View' ? 'View' : '✓') : 'None'}
                        </Badge>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Role List */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Role Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Users</TableHead>
                <TableHead>Permissions Summary</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedRoles.map(role => {
                // Show ALL permissions with proper levels
                const allPermEntries = ALL_PERMISSIONS.map(perm => {
                  const level = role.permissions[perm] || 'None';
                  const hasIt = role.detailedPermissions?.includes(perm) || level === 'Full' || level === 'View';
                  return { perm, level: hasIt ? level : 'None' };
                });
                // Group by module for summary
                const moduleSummary: Record<string, string> = {};
                Object.entries(groupedPerms).forEach(([mod, perms]) => {
                  const granted = perms.filter(p => {
                    const lvl = role.permissions[p];
                    return lvl === 'Full' || lvl === 'View' || role.detailedPermissions?.includes(p);
                  });
                  if (granted.length === 0) moduleSummary[mod] = 'None';
                  else if (granted.length === perms.length) moduleSummary[mod] = 'Full';
                  else moduleSummary[mod] = 'View';
                });

                return (
                  <TableRow key={role.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-primary" />
                        <span className="font-medium">{role.name}</span>
                      </div>
                    </TableCell>
                    <TableCell><Badge variant={role.type === 'System' ? 'default' : 'secondary'}>{role.type}</Badge></TableCell>
                    <TableCell className="text-sm">{role.userCount} user{role.userCount !== 1 ? 's' : ''}</TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1 max-w-md">
                        {Object.entries(moduleSummary).map(([k, v]) => (
                          <Badge
                            key={k}
                            variant={v === 'Full' ? 'default' : v === 'View' ? 'secondary' : 'outline'}
                            className={`text-[10px] ${v === 'None' ? 'opacity-40 border-destructive/30' : ''}`}
                          >
                            {k}: {v}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setSelectedRoleId(role.id)} title="View permissions">
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <PermissionGate permission="Edit_roles">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(role)}><Edit className="w-3.5 h-3.5" /></Button>
                        </PermissionGate>
                        {role.type !== 'System' && (
                          <PermissionGate permission="Delete_roles">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteConfirm(role.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                          </PermissionGate>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AdvancedPagination page={page} totalPages={totalPages} totalItems={displayedRoles.length} perPage={perPage} onPageChange={setPage} onPerPageChange={setPerPage} />

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto scrollbar-themed">
          <DialogHeader><DialogTitle>{editRole ? 'Edit Role' : 'Create New Role'}</DialogTitle></DialogHeader>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-1 block">Role Name <span className="text-destructive">*</span></label>
              <Input value={formName} onChange={e => setFormName(e.target.value)} placeholder="Enter role name" />
            </div>
            <div>
              <label className="text-sm font-medium mb-3 block">Permissions <span className="text-destructive">*</span></label>
              <div className="space-y-4">
                {Object.entries(groupedPerms).map(([module, perms]) => (
                  <div key={module}>
                    <h4 className="text-sm font-semibold text-primary mb-2">{module}</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {perms.map(perm => (
                        <div key={perm} className="flex items-center justify-between p-2 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                          <span className="text-xs">{perm.replace(/_/g, ' ')}</span>
                          <Switch
                            checked={formPerms.includes(perm)}
                            onCheckedChange={() => togglePerm(perm)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={saveRole} disabled={!formName.trim()}>{editRole ? 'Update Role' : 'Create Role'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Confirm Delete</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete this role?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => deleteRole(deleteConfirm!)}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Roles;
