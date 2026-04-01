import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { roles as allRoles } from '@/data/mockData';
import { Plus, Edit, Trash2, Shield } from 'lucide-react';
import type { Role } from '@/data/mockData';
import AdvancedPagination from '@/components/shared/AdvancedPagination';

const ALL_PERMISSIONS = [
  'View_dashboard', 'View_users', 'Create_users', 'Edit_users',
  'View_roles', 'Create_roles', 'Edit_roles',
  'View_projects', 'Create_projects', 'Edit_projects', 'Delete_projects',
  'View_platforms',
  'View_performance_entries', 'Create_performance_entries', 'Edit_performance_entries', 'Delete_performance_entries',
  'Team_spend', 'Spend_chart', 'Spend_chart_report', 'Platform_spend_report',
  'Monthly_spend', 'Quarterly_spend_report', 'Project_spend_report',
  'Export_performance_entries', 'Import_performance_entries',
  'Team_spend_report', 'View_reports',
];

const permissionToModule = (perm: string) => {
  if (perm.includes('dashboard')) return 'Dashboard';
  if (perm.includes('users')) return 'Users';
  if (perm.includes('roles')) return 'Roles';
  if (perm.includes('projects')) return 'Projects';
  if (perm.includes('platforms')) return 'Platforms';
  if (perm.includes('performance')) return 'Performance';
  if (perm.includes('report') || perm.includes('spend') || perm.includes('chart')) return 'Reports';
  return 'Other';
};

const Roles = () => {
  const [roleList, setRoleList] = useState<(Role & { detailedPermissions?: string[] })[]>(
    allRoles.map(r => ({
      ...r,
      detailedPermissions: Object.entries(r.permissions)
        .filter(([, v]) => v === 'Full')
        .flatMap(([k]) => ALL_PERMISSIONS.filter(p => permissionToModule(p) === k))
    }))
  );
  const [showDialog, setShowDialog] = useState(false);
  const [editRole, setEditRole] = useState<typeof roleList[0] | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formPerms, setFormPerms] = useState<string[]>([]);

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

  const totalPages = Math.max(1, Math.ceil(roleList.length / perPage));
  const paginatedRoles = roleList.slice((page - 1) * perPage, page * perPage);

  const groupedPerms = ALL_PERMISSIONS.reduce((acc, p) => {
    const mod = permissionToModule(p);
    if (!acc[mod]) acc[mod] = [];
    acc[mod].push(p);
    return acc;
  }, {} as Record<string, string[]>);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Roles & Permissions</h1>
          <p className="text-sm text-muted-foreground">Define access levels for each role</p>
        </div>
        <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Create Role</Button>
      </div>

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
              {paginatedRoles.map(role => (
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
                    <div className="flex flex-wrap gap-1">
                      {Object.entries(role.permissions).filter(([, v]) => v !== 'None').slice(0, 5).map(([k, v]) => (
                        <Badge key={k} variant={v === 'Full' ? 'default' : 'outline'} className="text-[10px]">{k}: {v}</Badge>
                      ))}
                      {Object.entries(role.permissions).filter(([, v]) => v !== 'None').length > 5 && (
                        <Badge variant="outline" className="text-[10px]">+{Object.entries(role.permissions).filter(([, v]) => v !== 'None').length - 5} more</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(role)}><Edit className="w-3.5 h-3.5" /></Button>
                      {role.type !== 'System' && (
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteConfirm(role.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AdvancedPagination page={page} totalPages={totalPages} totalItems={roleList.length} perPage={perPage} onPageChange={setPage} onPerPageChange={setPerPage} />

      {/* Role Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {roleList.map(role => (
          <Card key={role.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-display font-semibold text-lg">{role.name}</h3>
                  <p className="text-xs text-muted-foreground">{role.type} Role — {role.userCount} user{role.userCount > 1 ? 's' : ''}</p>
                </div>
                <Badge variant={role.type === 'System' ? 'default' : 'secondary'}>{role.type}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(role.permissions).map(([module, level]) => (
                  <div key={module} className="flex items-center justify-between py-1.5 px-2 rounded bg-muted/50">
                    <span className="text-xs font-medium">{module}</span>
                    <Badge variant={level === 'Full' ? 'default' : level === 'View' ? 'secondary' : 'outline'} className="text-[10px] h-5">{level}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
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
