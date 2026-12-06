import type { AnnouncementItem, CreateAnnouncementInput } from 'src/types';

import { INITIAL_ANNOUNCEMENTS } from 'src/data';

import { apiFetch } from './api-client';
import { notificationService } from './notification.service';

const STORAGE_KEY = 'forgepixel_announcements_v2';

type CreateAnnouncementPayload = CreateAnnouncementInput & {
  rawFiles?: File[];
  coverFile?: File | null;
};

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
    try {
      return await apiFetch<AnnouncementItem[]>(`/api/announcements?limit=${limit}`);
    } catch {
      const all = await this.getAll();
      return all.slice(0, limit);
    }
  },

  async create(input: CreateAnnouncementPayload): Promise<AnnouncementItem> {
    try {
      const formData = new FormData();
      formData.append('title', input.title);
      formData.append('summary', input.summary);
      formData.append('content', input.content);
      formData.append('category', input.category);
      if (input.coverUrl) {
        formData.append('coverUrl', input.coverUrl);
      }
      if (input.isPinned) {
        formData.append('isPinned', 'true');
      }
      if (input.coverFile) {
        formData.append('coverFile', input.coverFile);
      }
      if (input.rawFiles?.length) {
        input.rawFiles.forEach((file) => {
          formData.append('files', file);
        });
      }

      const created = await apiFetch<AnnouncementItem>(
        '/api/announcements',
        {
          method: 'POST',
          body: formData,
        },
        15000
      );

      writeStorage([created, ...readStorage().filter((i) => i.id !== created.id)]);
      notificationService.push({
        type: 'announcement',
        title: `Yeni ${created.category}: ${created.title}`,
        description: created.summary,
        href: `/announcements?id=${created.id}`,
      });
      return created;
    } catch {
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
    }
  },

  async remove(id: string): Promise<void> {
    try {
      await apiFetch<void>(`/api/announcements/${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {
      // Fallback to local storage removal below
    }
    const items = readStorage().filter((item) => item.id !== id);
    writeStorage(items);
  },
};
