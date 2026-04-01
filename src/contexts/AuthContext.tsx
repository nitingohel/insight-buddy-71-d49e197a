import { createContext, useContext, useState, ReactNode } from 'react';
import { users } from '@/data/mockData';

interface AuthContextType {
  isLoggedIn: boolean;
  currentUser: typeof users[0] | null;
  proxyUser: typeof users[0] | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  proxyLogin: (userId: string) => void;
  exitProxy: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('pms-logged-in') === 'true');
  const [currentUser, setCurrentUser] = useState<typeof users[0] | null>(() => {
    const saved = localStorage.getItem('pms-user');
    return saved ? JSON.parse(saved) : null;
  });
  const [proxyUser, setProxyUser] = useState<typeof users[0] | null>(null);

  const login = (email: string, _password: string) => {
    const user = users.find(u => u.email === email);
    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
      localStorage.setItem('pms-logged-in', 'true');
      localStorage.setItem('pms-user', JSON.stringify(user));
      return true;
    }
    // Allow any email for demo
    const demoUser = { ...users[0], email, name: email.split('@')[0] };
    setIsLoggedIn(true);
    setCurrentUser(demoUser);
    localStorage.setItem('pms-logged-in', 'true');
    localStorage.setItem('pms-user', JSON.stringify(demoUser));
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setProxyUser(null);
    localStorage.removeItem('pms-logged-in');
    localStorage.removeItem('pms-user');
  };

  const proxyLogin = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) setProxyUser(user);
  };

  const exitProxy = () => setProxyUser(null);

  return (
    <AuthContext.Provider value={{ isLoggedIn, currentUser, proxyUser, login, logout, proxyLogin, exitProxy }}>
      {children}
    </AuthContext.Provider>
  );
};
