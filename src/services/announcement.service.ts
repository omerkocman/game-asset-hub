import type { AnnouncementItem, CreateAnnouncementInput } from 'src/types';

import { INITIAL_ANNOUNCEMENTS } from 'src/data';

import { notificationService } from './notification.service';

const STORAGE_KEY = 'forgepixel_announcements_v2';

function readStorage(): AnnouncementItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ANNOUNCEMENTS));
      return INITIAL_ANNOUNCEMENTS;
    }
    return JSON.parse(raw) as AnnouncementItem[];
  } catch {
    return INITIAL_ANNOUNCEMENTS;
  }
}

function writeStorage(items: AnnouncementItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    return;
  }
}

export const announcementService = {
  async getAll(): Promise<AnnouncementItem[]> {
    const items = readStorage();
    return [...items].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  },

  async getLatest(limit = 5): Promise<AnnouncementItem[]> {
    const all = await this.getAll();
    return all.slice(0, limit);
  },

  async create(input: CreateAnnouncementInput): Promise<AnnouncementItem> {
    const items = readStorage();
    const newItem: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: input.title,
      summary: input.summary,
      content: input.content,
      category: input.category,
      coverUrl: input.coverUrl || '/assets/images/cover/cover-1.webp',
      publishedAt: new Date().toISOString(),
      isPinned: input.isPinned ?? false,
      attachments: input.attachments.map((att, index) => ({
        ...att,
        id: `att-${Date.now()}-${index}`,
      })),
    };
    writeStorage([newItem, ...items]);
    notificationService.push({
      type: 'announcement',
      title: `Yeni ${newItem.category}: ${newItem.title}`,
      description: newItem.summary,
      href: `/announcements?id=${newItem.id}`,
    });
    return newItem;
  },

  async remove(id: string): Promise<void> {
    const items = readStorage().filter((item) => item.id !== id);
    writeStorage(items);
  },
};
