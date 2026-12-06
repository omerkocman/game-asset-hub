import type { AuthUser, LoginInput } from 'src/types';

import { useMemo, useState, useContext, useCallback, createContext } from 'react';

import { authService } from 'src/services';

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (input: LoginInput) => Promise<AuthUser>;
  updateProfile: (patch: Partial<AuthUser>) => Promise<AuthUser | null>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => authService.getCurrentUser());

  const login = useCallback(async (input: LoginInput) => {
    const loggedInUser = await authService.login(input);
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const updateProfile = useCallback(async (patch: Partial<AuthUser>) => {
    const updated = await authService.updateProfile(patch);
    if (updated) {
      setUser(updated);
    }
    return updated;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === 'admin',
      login,
      updateProfile,
      logout,
    }),
    [user, login, updateProfile, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
