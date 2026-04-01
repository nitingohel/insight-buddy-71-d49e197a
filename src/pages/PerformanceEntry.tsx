import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { performanceEntries as allEntries, projects, platforms } from '@/data/mockData';
import { Plus, Upload, Edit, Trash2 } from 'lucide-react';
import type { PerformanceEntry } from '@/data/mockData';

const PerformanceEntryPage = () => {
  const [entries, setEntries] = useState(allEntries);
  const [showDialog, setShowDialog] = useState(false);
  const [editEntry, setEditEntry] = useState<PerformanceEntry | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [formData, setFormData] = useState({ date: '', project: '', platform: '', spend: 0, leads: 0, cpl: 0, revenue: 0, roas: 0 });

  const totals = {
    spend: entries.reduce((a, e) => a + e.spend, 0),
    leads: entries.reduce((a, e) => a + e.leads, 0),
    revenue: entries.reduce((a, e) => a + e.revenue, 0),
  };
  const avgCPL = totals.leads > 0 ? Math.round(totals.spend / totals.leads) : 0;
  const avgROAS = totals.spend > 0 ? (totals.revenue / totals.spend).toFixed(1) : '0';

  const openCreate = () => { setEditEntry(null); setFormData({ date: '01 Apr', project: '', platform: '', spend: 0, leads: 0, cpl: 0, revenue: 0, roas: 0 }); setShowDialog(true); };
  const openEdit = (e: PerformanceEntry) => { setEditEntry(e); setFormData({ date: e.date, project: e.project, platform: e.platform, spend: e.spend, leads: e.leads, cpl: e.cpl, revenue: e.revenue, roas: e.roas }); setShowDialog(true); };
  const saveEntry = () => {
    if (editEntry) {
      setEntries(prev => prev.map(e => e.id === editEntry.id ? { ...e, ...formData } : e));
    } else {
      setEntries(prev => [...prev, { id: String(Date.now()), ...formData }]);
    }
    setShowDialog(false);
  };
  const deleteEntry = (id: string) => { setEntries(prev => prev.filter(e => e.id !== id)); setDeleteConfirm(null); };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Performance Entry</h1>
          <p className="text-sm text-muted-foreground">Log daily Spend, Leads, CPL, Revenue and ROAS per project</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Upload className="w-4 h-4 mr-1" />Import CSV</Button>
          <Button size="sm" onClick={openCreate}><Plus className="w-4 h-4 mr-1" />Add Entry</Button>
        </div>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { l: 'Total Spend', v: `₹${(totals.spend / 100000).toFixed(1)}L` },
          { l: 'Total Leads', v: totals.leads.toLocaleString() },
          { l: 'Avg CPL', v: `₹${avgCPL}` },
          { l: 'Total Revenue', v: `₹${(totals.revenue / 100000).toFixed(1)}L` },
          { l: 'Avg ROAS', v: `${avgROAS}x` },
        ].map((s, i) => (
          <Card key={i}><CardContent className="p-4 text-center"><p className="text-xl font-display font-bold">{s.v}</p><p className="text-xs text-muted-foreground">{s.l}</p></CardContent></Card>
        ))}
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead className="text-right">Spend (₹)</TableHead>
                <TableHead className="text-right">Leads</TableHead>
                <TableHead className="text-right">CPL (₹)</TableHead>
                <TableHead className="text-right">Revenue (₹)</TableHead>
                <TableHead className="text-right">ROAS</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map(e => (
                <TableRow key={e.id}>
                  <TableCell className="text-sm">{e.date}</TableCell>
                  <TableCell className="text-sm font-medium">{e.project}</TableCell>
                  <TableCell className="text-sm">{e.platform}</TableCell>
                  <TableCell className="text-right text-sm">{e.spend.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-sm">{e.leads}</TableCell>
                  <TableCell className="text-right text-sm">{e.cpl}</TableCell>
                  <TableCell className="text-right text-sm">{e.revenue.toLocaleString()}</TableCell>
                  <TableCell className="text-right text-sm">{e.roas}x</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => openEdit(e)}><Edit className="w-3.5 h-3.5" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => setDeleteConfirm(e.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add/Edit Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editEntry ? 'Edit Entry' : 'Add Performance Entry'}</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div><label className="text-sm font-medium mb-1 block">Date</label><Input value={formData.date} onChange={e => setFormData(f => ({ ...f, date: e.target.value }))} /></div>
            <div>
              <label className="text-sm font-medium mb-1 block">Project</label>
              <Select value={formData.project} onValueChange={v => setFormData(f => ({ ...f, project: v }))}>
                <SelectTrigger><SelectValue placeholder="Select project" /></SelectTrigger>
                <SelectContent>{projects.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Platform</label>
              <Select value={formData.platform} onValueChange={v => setFormData(f => ({ ...f, platform: v }))}>
                <SelectTrigger><SelectValue placeholder="Select platform" /></SelectTrigger>
                <SelectContent>{platforms.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-sm font-medium mb-1 block">Spend (₹)</label><Input type="number" value={formData.spend} onChange={e => setFormData(f => ({ ...f, spend: +e.target.value }))} /></div>
              <div><label className="text-sm font-medium mb-1 block">Leads</label><Input type="number" value={formData.leads} onChange={e => setFormData(f => ({ ...f, leads: +e.target.value }))} /></div>
              <div><label className="text-sm font-medium mb-1 block">Revenue (₹)</label><Input type="number" value={formData.revenue} onChange={e => setFormData(f => ({ ...f, revenue: +e.target.value }))} /></div>
              <div><label className="text-sm font-medium mb-1 block">ROAS</label><Input type="number" step="0.1" value={formData.roas} onChange={e => setFormData(f => ({ ...f, roas: +e.target.value }))} /></div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>Cancel</Button>
            <Button onClick={saveEntry}>{editEntry ? 'Update' : 'Add'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Confirm Delete</DialogTitle></DialogHeader>
          <p className="text-sm text-muted-foreground">Are you sure you want to delete this entry?</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirm(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => deleteEntry(deleteConfirm!)}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default PerformanceEntryPage;
