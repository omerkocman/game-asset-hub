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

export const bannerService = {
  getAll(): TopBannerItem[] {
    return readBanners();
  },

  getActive(): TopBannerItem[] {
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
    return nextItem;
  },

  update(id: string, patch: Partial<Omit<TopBannerItem, 'id'>>): TopBannerItem[] {
    const next = readBanners().map((item) => (item.id === id ? { ...item, ...patch } : item));
    writeBanners(next);
    return next;
  },

  toggleActive(id: string): TopBannerItem[] {
    const next = readBanners().map((item) =>
      item.id === id ? { ...item, active: !item.active } : item
    );
    writeBanners(next);
    return next;
  },

  remove(id: string): TopBannerItem[] {
    const next = readBanners().filter((item) => item.id !== id);
    writeBanners(next);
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
