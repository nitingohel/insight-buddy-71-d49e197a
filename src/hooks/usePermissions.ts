/**
 * Hook to check permissions for the active user (proxy or current)
 */
import { useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { roles } from '@/data/mockData';

export const usePermissions = () => {
  const { currentUser, proxyUser } = useAuth();
  const activeUser = proxyUser || currentUser;

  const activeRole = useMemo(() => {
    if (!activeUser) return null;
    return roles.find(r => r.name === activeUser.role) || null;
  }, [activeUser]);

  const hasPermission = (permKey: string, level: 'View' | 'Full' = 'View'): boolean => {
    if (!activeRole) return false;
    const perm = activeRole.permissions[permKey];
    if (!perm || perm === 'None') return false;
    if (level === 'View') return perm === 'View' || perm === 'Full';
    return perm === 'Full';
  };

  const canView = (permKey: string) => hasPermission(permKey, 'View');
  const canEdit = (permKey: string) => hasPermission(permKey, 'Full');

  const isSuperAdmin = activeRole?.name === 'Super Admin' || activeRole?.name === 'Super-admin' || activeRole?.name === 'Admin';

  return { activeUser, activeRole, hasPermission, canView, canEdit, isSuperAdmin };
};
