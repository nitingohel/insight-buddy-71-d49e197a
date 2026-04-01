import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { roles } from '@/data/mockData';

const permColors: Record<string, string> = { Full: 'default', View: 'secondary', None: 'outline' };

const Roles = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Roles & Permissions</h1>
        <p className="text-sm text-muted-foreground">Define access levels for each role</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map(role => (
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
                    <Badge variant={permColors[level] as any} className="text-[10px] h-5">{level}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Roles;
