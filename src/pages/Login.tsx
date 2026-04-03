import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun, Eye, EyeOff } from 'lucide-react';
import { users as mockUsers } from '@/data/mockData';
import { getSignupByEmail, verifyPassword, getSignups, signupToUser } from '@/services/inviteStore';

const Login = () => {
  const [email, setEmail] = useState('super-admin@adtorise.com');
  const [password, setPassword] = useState('admin123');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); return; }

    // Check mock users first
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      const success = login(email, password);
      if (!success) { setError('Invalid credentials'); }
      return;
    }

    // Check signup users from localStorage
    const signupUser = getSignupByEmail(email);
    if (signupUser) {
      if (!verifyPassword(email, password)) {
        setError('Invalid password. Please try again.');
        return;
      }

      // Push to mockUsers so auth service can find them
      if (!mockUsers.find(u => u.email === email)) {
        const statusUpdates = JSON.parse(localStorage.getItem('pms_user_status') || '{}');
        const role = statusUpdates[`${email.toLowerCase()}_role`] || 'User';
        mockUsers.push({
          id: signupUser.id,
          name: signupUser.fullName,
          email: signupUser.email,
          role,
          avatar: '',
          projects: 0,
          status: 'Active',
          lastLogin: new Date().toLocaleString(),
          phone: signupUser.mobile,
          department: '',
        });
      }
      const success = login(email, password);
      if (!success) { setError('Login failed. Please try again.'); }
      return;
    }

    // Demo fallback
    const success = login(email, password);
    if (!success) { setError('Invalid credentials'); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative">
      <button onClick={toggleTheme} className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted">
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </button>

      <Card className="w-full max-w-md shadow-2xl">
        <CardContent className="p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl mx-auto mb-4 font-display">
              A
            </div>
            <h1 className="text-2xl font-display font-bold">AdtoRise PMS</h1>
            <p className="text-sm text-muted-foreground mt-1">Performance Management System</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Email</label>
              <Input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Password</label>
              <div className="relative">
                <Input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  placeholder="••••••••"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive font-medium">{error}</p>
            )}

            <Button type="submit" className="w-full">Sign In</Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-6">
            Demo: Use pre-filled credentials to log in
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;