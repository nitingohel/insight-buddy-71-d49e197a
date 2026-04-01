import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun, Save } from 'lucide-react';

const SettingsPage = () => {
  const { currentUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [profile, setProfile] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    department: currentUser?.department || '',
  });

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-display font-bold">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your profile and preferences</p>
      </div>

      {/* Profile */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Profile Information</h3>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
              {currentUser?.avatar || 'U'}
            </div>
            <div>
              <p className="font-medium">{currentUser?.name}</p>
              <p className="text-sm text-muted-foreground">{currentUser?.role}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div><label className="text-sm font-medium mb-1 block">Full Name</label><Input value={profile.name} onChange={e => setProfile(p => ({ ...p, name: e.target.value }))} /></div>
            <div><label className="text-sm font-medium mb-1 block">Email</label><Input value={profile.email} onChange={e => setProfile(p => ({ ...p, email: e.target.value }))} /></div>
            <div><label className="text-sm font-medium mb-1 block">Phone</label><Input value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} /></div>
            <div><label className="text-sm font-medium mb-1 block">Department</label><Input value={profile.department} onChange={e => setProfile(p => ({ ...p, department: e.target.value }))} /></div>
          </div>
          <Button className="mt-4"><Save className="w-4 h-4 mr-1" />Save Changes</Button>
        </CardContent>
      </Card>

      {/* Theme */}
      <Card>
        <CardContent className="p-6">
          <h3 className="font-semibold mb-4">Appearance</h3>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">{theme === 'light' ? 'Olbuz Light (Burnt Orange)' : 'AdtoRise Dark (Coral Pink + Midnight Navy)'}</p>
            </div>
            <Button variant="outline" onClick={toggleTheme}>
              {theme === 'light' ? <Moon className="w-4 h-4 mr-2" /> : <Sun className="w-4 h-4 mr-2" />}
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SettingsPage;
