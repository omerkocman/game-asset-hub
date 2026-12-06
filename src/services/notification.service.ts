export type AppNotificationType = 'asset' | 'announcement' | 'message' | 'purchase';

export interface AppNotification {
  id: string;
  type: AppNotificationType;
  title: string;
  description: string;
  href: string;
  isUnRead: boolean;
  createdAt: string;
}

const STORAGE_KEY = 'forgepixel_notifications_v1';
export const NOTIFICATIONS_UPDATED_EVENT = 'forgepixel:notifications-updated';

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    type: 'announcement',
    title: 'Kış Oyun Geliştirme Kampanyası',
    description: 'Seçili 3D paketlerde ve ücretsiz fırsat setlerinde yeni içerikler yayında.',
    href: '/announcements?id=ann-1',
    isUnRead: true,
    createdAt: '2026-12-05T14:00:00Z',
  },
  {
    id: 'notif-2',
    type: 'asset',
    title: 'Yeni Paket: Low-Poly Fantastik Krallık',
    description: 'Kuzey 3D Stüdyo tarafından 185+ modüler model eklendi.',
    href: '/assets/detail/low-poly-fantasy-kingdom-pack',
    isUnRead: true,
    createdAt: '2026-12-04T11:30:00Z',
  },
  {
    id: 'notif-3',
    type: 'asset',
    title: 'Ücretsiz Paket: Pixel Art Roguelike Zindan',
    description: 'Açık kaynak lisansıyla tüm geliştiricilere açıldı.',
    href: '/assets/detail/pixel-art-roguelike-dungeon-pack',
    isUnRead: false,
    createdAt: '2026-12-01T09:15:00Z',
  },
];

function emitUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(NOTIFICATIONS_UPDATED_EVENT));
  }
}

function readStorage(): AppNotification[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_NOTIFICATIONS));
      return INITIAL_NOTIFICATIONS;
    }
    return JSON.parse(raw) as AppNotification[];
  } catch {
    return INITIAL_NOTIFICATIONS;
  }
}

function writeStorage(items: AppNotification[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    emitUpdated();
  } catch {
    return;
  }
}

export const notificationService = {
  getAll(): AppNotification[] {
    return readStorage();
  },

  push(input: Omit<AppNotification, 'id' | 'isUnRead' | 'createdAt'>): AppNotification {
    const items = readStorage();
    const created: AppNotification = {
      id: `notif-${Date.now()}`,
      type: input.type,
      title: input.title,
      description: input.description,
      href: input.href,
      isUnRead: true,
      createdAt: new Date().toISOString(),
    };
    writeStorage([created, ...items].slice(0, 20));
    return created;
  },

  markAsRead(id: string): void {
    const items = readStorage().map((item) =>
      item.id === id ? { ...item, isUnRead: false } : item
    );
    writeStorage(items);
  },

  markAllAsRead(): void {
    const items = readStorage().map((item) => ({ ...item, isUnRead: false }));
    writeStorage(items);
  },

  clearAll(): void {
    writeStorage([]);
  },
};
