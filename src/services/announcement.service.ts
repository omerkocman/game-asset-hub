import type { AnnouncementItem, CreateAnnouncementInput } from 'src/types';

import { INITIAL_ANNOUNCEMENTS } from 'src/data';

import { apiFetch } from './api-client';
import { notificationService } from './notification.service';

const STORAGE_KEY = 'forgepixel_announcements_v2';

type CreateAnnouncementPayload = CreateAnnouncementInput & {
  rawFiles?: File[];
  coverFile?: File | null;
};

function hasLocalStorage(): boolean {
  try {
    return Boolean(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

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
    if (hasLocalStorage()) {
      const items = readStorage();
      return [...items].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }
    try {
      const items = await apiFetch<AnnouncementItem[]>('/api/announcements');
      writeStorage(items);
      return items;
    } catch {
      const items = readStorage();
      return [...items].sort(
        (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );
    }
  },

  async getLatest(limit = 5): Promise<AnnouncementItem[]> {
    const all = await this.getAll();
    return all.slice(0, limit);
  },

  async create(input: CreateAnnouncementPayload): Promise<AnnouncementItem> {
    const items = await this.getAll();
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
    const items = (await this.getAll()).filter((item) => item.id !== id);
    writeStorage(items);
  },
};
