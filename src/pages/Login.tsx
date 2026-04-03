import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun, Eye, EyeOff, ShieldAlert, Clock } from 'lucide-react';
import { users as mockUsers } from '@/data/mockData';
import { getSignupByEmail, verifyPassword, getSignups, signupToUser } from '@/services/inviteStore';

const Login = () => {
  const [email, setEmail] = useState('super-admin@adtorise.com');
  const [password, setPassword] = useState('admin123');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [errorType, setErrorType] = useState<'general' | 'inactive' | 'pending'>('general');
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields'); setErrorType('general'); return; }

    // Check mock users first
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      if (user.status === 'Inactive') {
        setError('Your account has been deactivated. Please contact admin for assistance.');
        setErrorType('inactive');
        return;
      }
      if (user.status === 'Pending') {
        setError('Your account is pending admin approval. Please wait for activation.');
        setErrorType('pending');
        return;
      }
      const success = login(email, password);
      if (!success) { setError('Invalid credentials'); setErrorType('general'); }
      return;
    }

    // Check signup users from localStorage
    const signupUser = getSignupByEmail(email);
    if (signupUser) {
      // Find the user in the "all users" list (admin may have changed status)
      const allSignupUsers = getSignups().map(signupToUser);
      const su = allSignupUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
      
      // Check password
      if (!verifyPassword(email, password)) {
        setError('Invalid password. Please try again.');
        setErrorType('general');
        return;
      }

      // For signup users, check if admin has activated them
      // We check localStorage for status updates
      const statusUpdates = JSON.parse(localStorage.getItem('pms_user_status') || '{}');
      const currentStatus = statusUpdates[email.toLowerCase()] || 'Pending';
      
      if (currentStatus === 'Inactive') {
        setError('Your account has been deactivated. Please contact admin for assistance.');
        setErrorType('inactive');
        return;
      }
      if (currentStatus === 'Pending') {
        setError('Your account is pending admin approval. Please wait for activation.');
        setErrorType('pending');
        return;
      }

      // Active - allow login
      // Push to mockUsers so auth service can find them
      if (!mockUsers.find(u => u.email === email)) {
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
      if (!success) { setError('Login failed. Please try again.'); setErrorType('general'); }
      return;
    }

    // Demo fallback for mock users
    const success = login(email, password);
    if (!success) { setError('Invalid credentials'); setErrorType('general'); }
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
              <div className={`flex items-start gap-2 p-3 rounded-lg text-sm font-medium ${
                errorType === 'inactive' ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300 border border-red-200 dark:border-red-800' :
                errorType === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-300 border border-amber-200 dark:border-amber-800' :
                'text-destructive'
              }`}>
                {errorType === 'inactive' && <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" />}
                {errorType === 'pending' && <Clock className="w-4 h-4 mt-0.5 shrink-0" />}
                <span>{error}</span>
              </div>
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
