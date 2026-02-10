'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { api } from '@/lib/api';
import { useUIStore } from '@/stores/ui-store';
import { useProfileStore } from '@/stores/profile-store';

export function useAuth() {
  const router = useRouter();
  const setSameUser = useUIStore((s) => s.setSameUser);
  const resetProfile = useProfileStore((s) => s.reset);

  const isAuthenticated = useCallback(() => {
    return !!Cookies.get('jwt');
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.get('/auth/signout');
    } catch {
      // Signout API errors are non-critical
    }
    Cookies.remove('jwt');
    setSameUser(false);
    resetProfile();
    router.push('/login');
  }, [router, setSameUser, resetProfile]);

  return { isAuthenticated, logout };
}
