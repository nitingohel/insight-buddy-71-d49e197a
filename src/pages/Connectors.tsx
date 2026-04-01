import { Plug } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { platforms } from '@/data/mockData';

const Connectors = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-display font-bold">Connectors</h1>
        <p className="text-sm text-muted-foreground">Manage platform integrations and API connections</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {platforms.map(p => (
          <Card key={p.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-lg font-bold">{p.icon}</div>
                  <div>
                    <h3 className="font-semibold">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">{p.channels.join(', ')}</p>
                  </div>
                </div>
                <Badge variant={p.status === 'Connected' ? 'default' : p.status === 'Expiring' ? 'secondary' : 'destructive'}>{p.status}</Badge>
              </div>
              {p.tokenExpiry && <p className="text-xs text-warning mb-3">⚠ Token expires in {p.tokenExpiry}</p>}
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">{p.status === 'Connected' ? 'Manage' : 'Connect'}</Button>
                {p.tokenExpiry && <Button size="sm">Renew Token</Button>}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Connectors;
