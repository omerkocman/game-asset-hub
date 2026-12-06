import { apiFetch } from './api-client';

export type TopBannerItem = {
  id: string;
  message: string;
  href: string;
  active: boolean;
};

const STORAGE_KEY = 'forgepixel_top_banners_v1';
const BANNERS_EVENT = 'forgepixel:banners-updated';

const INITIAL_BANNERS: TopBannerItem[] = [
  {
    id: 'banner-1',
    message: 'Kış Oyun Geliştirme Etkinliği başladı — Yeni ücretsiz paketleri ve fırsatları keşfet',
    href: '/announcements',
    active: true,
  },
];

function readBanners(): TopBannerItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BANNERS));
      return INITIAL_BANNERS;
    }
    const parsed = JSON.parse(raw) as TopBannerItem[];
    return Array.isArray(parsed) ? parsed : INITIAL_BANNERS;
  } catch {
    return INITIAL_BANNERS;
  }
}

function writeBanners(items: TopBannerItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(BANNERS_EVENT));
  } catch {
    return;
  }
}

let synced = false;
function syncFromApiOnce(): void {
  if (synced || typeof window === 'undefined') return;
  synced = true;
  apiFetch<TopBannerItem[]>('/api/banners')
    .then((remote) => {
      if (Array.isArray(remote) && remote.length > 0) {
        writeBanners(remote);
      }
    })
    .catch(() => {
      // Keep local fallback when backend is offline
    });
}

export const bannerService = {
  getAll(): TopBannerItem[] {
    syncFromApiOnce();
    return readBanners();
  },

  getActive(): TopBannerItem[] {
    syncFromApiOnce();
    return readBanners().filter((item) => item.active && item.message.trim().length > 0);
  },

  create(input: { message: string; href?: string; active?: boolean }): TopBannerItem {
    const items = readBanners();
    const nextItem: TopBannerItem = {
      id: `banner-${Date.now()}`,
      message: input.message.trim(),
      href: input.href?.trim() || '/announcements',
      active: input.active ?? true,
    };
    writeBanners([...items, nextItem]);
    apiFetch<TopBannerItem>('/api/banners', {
      method: 'POST',
      body: JSON.stringify({
        message: nextItem.message,
        href: nextItem.href,
        active: nextItem.active,
      }),
    }).catch(() => {});
    return nextItem;
  },

  update(id: string, patch: Partial<Omit<TopBannerItem, 'id'>>): TopBannerItem[] {
    const next = readBanners().map((item) => (item.id === id ? { ...item, ...patch } : item));
    writeBanners(next);
    apiFetch<TopBannerItem>(`/api/banners/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(patch),
    }).catch(() => {});
    return next;
  },

  toggleActive(id: string): TopBannerItem[] {
    const next = readBanners().map((item) =>
      item.id === id ? { ...item, active: !item.active } : item
    );
    writeBanners(next);
    apiFetch<TopBannerItem>(`/api/banners/${encodeURIComponent(id)}/toggle`, {
      method: 'PATCH',
    }).catch(() => {});
    return next;
  },

  remove(id: string): TopBannerItem[] {
    const next = readBanners().filter((item) => item.id !== id);
    writeBanners(next);
    apiFetch<void>(`/api/banners/${encodeURIComponent(id)}`, { method: 'DELETE' }).catch(() => {});
    return next;
  },

  subscribe(listener: () => void): () => void {
    window.addEventListener(BANNERS_EVENT, listener);
    window.addEventListener('storage', listener);
    return () => {
      window.removeEventListener(BANNERS_EVENT, listener);
      window.removeEventListener('storage', listener);
    };
  },
};
