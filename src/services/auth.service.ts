import type { AuthUser, LoginInput } from 'src/types';

import { apiFetch } from './api-client';

const STORAGE_KEY = 'forgepixel_auth_user_v2';

const DEMO_ACCOUNTS: (AuthUser & { password: string })[] = [
  {
    id: 'user-admin',
    slug: 'omer-kocman',
    name: 'Ömer Koçman',
    email: 'admin@forgepixel.io',
    password: 'admin123',
    role: 'admin',
    avatarUrl: '/assets/images/avatar/avatar-25.webp',
    bio: '3D çevre tasarımı, modüler sahneler ve oyun içi arayüz sistemleri geliştiriyorum.',
    interests: [
      '3D Modelleme',
      'Çevre Tasarımı',
      'PBR Doku & Materyal',
      'UI / UX Tasarımı',
      'Seviye Tasarımı',
    ],
  },
  {
    id: 'user-dev',
    slug: 'selin-yilmaz',
    name: 'Selin Yılmaz',
    email: 'dev@forgepixel.io',
    password: 'dev123',
    role: 'developer',
    avatarUrl: '/assets/images/avatar/avatar-2.webp',
    bio: 'Shader, görsel efekt ve stilize 2D/VFX paketleri üzerine çalışıyorum.',
    interests: [
      'VFX & Parçacık',
      'Shader & Materyal',
      '2D Sanat',
      'Teknik Sanat',
      'Indie Geliştirme',
    ],
  },
];

export const authService = {
  getCurrentUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as AuthUser;
      if (!parsed.interests) {
        const matched = DEMO_ACCOUNTS.find((acc) => acc.id === parsed.id);
        return { ...parsed, interests: matched?.interests ?? [] };
      }
      return parsed;
    } catch {
      return null;
    }
  },

  async login(input: LoginInput): Promise<AuthUser> {
    try {
      const remoteUser = await apiFetch<AuthUser>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remoteUser));
      } catch {
        return remoteUser;
      }
      return remoteUser;
    } catch {
      const email = input.email.trim().toLowerCase();
      const password = input.password.trim();

      const matched = DEMO_ACCOUNTS.find(
        (account) => account.email.toLowerCase() === email && account.password === password
      );

      if (!matched) {
        throw new Error('E-posta veya şifre hatalı. Demo hesaplardan birini kullanabilirsiniz.');
      }

      const user: AuthUser = {
        id: matched.id,
        slug: matched.slug,
        name: matched.name,
        email: matched.email,
        role: matched.role,
        avatarUrl: matched.avatarUrl,
        bio: matched.bio,
        interests: matched.interests ?? [],
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } catch {
        return user;
      }

      return user;
    }
  },

  async updateProfile(patch: Partial<AuthUser>): Promise<AuthUser | null> {
    const current = this.getCurrentUser();
    if (!current) return null;
    const updated: AuthUser = { ...current, ...patch };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      return updated;
    }
    return updated;
  },

  async logout(): Promise<void> {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      return;
    }
  },
};
