import type { AssetItem, AssetCategory, CreateAssetInput } from 'src/types';

import { INITIAL_ASSETS } from 'src/data';

import { apiFetch } from './api-client';
import { notificationService } from './notification.service';

const STORAGE_KEY = 'forgepixel_assets_v7';
const OWNED_STORAGE_KEY = 'forgepixel_owned_assets_v1';
const SAVED_STORAGE_KEY = 'forgepixel_saved_assets_v1';
const LIBRARY_EVENT = 'forgepixel:library-updated';

function emitLibraryUpdate(): void {
  try {
    window.dispatchEvent(new Event(LIBRARY_EVENT));
  } catch {
    return;
  }
}

function readStorage(): AssetItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ASSETS));
      return INITIAL_ASSETS;
    }
    return JSON.parse(raw) as AssetItem[];
  } catch {
    return INITIAL_ASSETS;
  }
}

function writeStorage(items: AssetItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    return;
  }
}

function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export const assetService = {
  async getAll(): Promise<AssetItem[]> {
    try {
      const items = await apiFetch<AssetItem[]>('/api/assets');
      writeStorage(items);
      return items;
    } catch {
      return readStorage();
    }
  },

  async getFeatured(): Promise<AssetItem[]> {
    try {
      return await apiFetch<AssetItem[]>('/api/assets?featured=true');
    } catch {
      const items = readStorage();
      return items.filter((item) => item.featured);
    }
  },

  async getByCategory(category: AssetCategory): Promise<AssetItem[]> {
    try {
      return await apiFetch<AssetItem[]>(`/api/assets?category=${encodeURIComponent(category)}`);
    } catch {
      const items = readStorage();
      return items.filter((item) => item.category === category);
    }
  },

  async getBySlug(slug: string): Promise<AssetItem | undefined> {
    try {
      return await apiFetch<AssetItem>(`/api/assets/${encodeURIComponent(slug)}`);
    } catch {
      const items = readStorage();
      return items.find((item) => item.slug === slug || item.id === slug);
    }
  },

  async getByAuthorSlug(authorSlug: string): Promise<AssetItem[]> {
    try {
      return await apiFetch<AssetItem[]>(
        `/api/assets?authorSlug=${encodeURIComponent(authorSlug)}`
      );
    } catch {
      const items = readStorage();
      return items.filter((item) => item.authorSlug === authorSlug);
    }
  },

  async create(input: CreateAssetInput): Promise<AssetItem> {
    try {
      const created = await apiFetch<AssetItem>('/api/assets', {
        method: 'POST',
        body: JSON.stringify(input),
      });
      writeStorage([created, ...readStorage().filter((i) => i.id !== created.id)]);
      notificationService.push({
        type: 'asset',
        title: `Yeni Asset: ${created.title}`,
        description: `${created.authorName} tarafından kütüphaneye eklendi.`,
        href: `/assets/detail/${created.slug}`,
      });
      return created;
    } catch {
      const items = readStorage();
      const newItem: AssetItem = {
        id: `asset-${Date.now()}`,
        slug: `${createSlug(input.title)}-${Date.now().toString().slice(-4)}`,
        title: input.title,
        shortDescription: input.shortDescription,
        description: input.description,
        category: input.category,
        subCategory: input.subCategory || 'environments',
        price: input.price,
        currency: input.currency ?? 'TRY',
        engineCompatibility: input.engineCompatibility,
        fileFormats: input.fileFormats,
        fileSizeMb: input.fileSizeMb,
        licenseType: input.licenseType,
        features: input.features,
        thumbnailUrl: input.thumbnailUrl,
        galleryUrls: input.galleryUrls?.length ? input.galleryUrls : [input.thumbnailUrl],
        featured: input.featured ?? false,
        spotlight: input.spotlight ?? false,
        downloadCount: 0,
        authorName: input.authorName,
        authorSlug: input.authorSlug || createSlug(input.authorName),
        authorAvatarUrl: input.authorAvatarUrl || '/assets/icons/workspaces/logo-1.webp',
        createdAt: new Date().toISOString(),
      };
      writeStorage([newItem, ...items]);
      notificationService.push({
        type: 'asset',
        title: `Yeni Asset: ${newItem.title}`,
        description: `${newItem.authorName} tarafından kütüphaneye eklendi.`,
        href: `/assets/detail/${newItem.slug}`,
      });
      return newItem;
    }
  },

  async toggleFeatured(id: string): Promise<void> {
    try {
      await apiFetch<AssetItem>(`/api/assets/${encodeURIComponent(id)}/featured`, {
        method: 'PATCH',
      });
    } catch {
      // Fallback to local storage update below
    }
    const items = readStorage().map((item) =>
      item.id === id ? { ...item, featured: !item.featured } : item
    );
    writeStorage(items);
  },

  async toggleSpotlight(id: string): Promise<void> {
    try {
      await apiFetch<AssetItem>(`/api/assets/${encodeURIComponent(id)}/spotlight`, {
        method: 'PATCH',
      });
    } catch {
      // Fallback to local storage update below
    }
    const items = readStorage().map((item) =>
      item.id === id ? { ...item, spotlight: !item.spotlight } : item
    );
    writeStorage(items);
  },

  getOwnedIds(): string[] {
    try {
      const raw = localStorage.getItem(OWNED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  },

  getSavedIds(): string[] {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  },

  toggleSaved(id: string): { saved: boolean; ids: string[] } {
    const current = this.getSavedIds();
    const exists = current.includes(id);
    const next = exists ? current.filter((item) => item !== id) : [id, ...current];
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      emitLibraryUpdate();
    } catch {
      return { saved: !exists, ids: next };
    }
    return { saved: !exists, ids: next };
  },

  async markOwned(id: string): Promise<string[]> {
    const current = this.getOwnedIds();
    const next = current.includes(id) ? current : [id, ...current];
    try {
      localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify(next));
      emitLibraryUpdate();
    } catch {
      return next;
    }
    return next;
  },

  async markPurchased(id: string): Promise<string[]> {
    const current = this.getOwnedIds();
    const next = current.includes(id) ? current : [id, ...current];
    try {
      localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify(next));
      emitLibraryUpdate();
    } catch {
      return next;
    }
    const found = readStorage().find((item) => item.id === id);
    if (found) {
      notificationService.push({
        type: 'purchase',
        title: `Lisans Tanımlandı: ${found.title}`,
        description: 'Paket kütüphanenizde indirmeye açıldı.',
        href: `/assets/detail/${found.slug}`,
      });
    }
    return next;
  },

  subscribeLibrary(listener: () => void): () => void {
    window.addEventListener(LIBRARY_EVENT, listener);
    window.addEventListener('storage', listener);
    return () => {
      window.removeEventListener(LIBRARY_EVENT, listener);
      window.removeEventListener('storage', listener);
    };
  },

  async incrementDownload(id: string): Promise<AssetItem | undefined> {
    try {
      const updated = await apiFetch<AssetItem>(
        `/api/assets/${encodeURIComponent(id)}/download`,
        { method: 'POST' }
      );
      writeStorage(readStorage().map((item) => (item.id === id ? updated : item)));
      return updated;
    } catch {
      let updatedItem: AssetItem | undefined;
      const items = readStorage().map((item) => {
        if (item.id === id) {
          updatedItem = { ...item, downloadCount: item.downloadCount + 1 };
          return updatedItem;
        }
        return item;
      });
      writeStorage(items);
      return updatedItem;
    }
  },

  async remove(id: string): Promise<void> {
    try {
      await apiFetch<void>(`/api/assets/${encodeURIComponent(id)}`, { method: 'DELETE' });
    } catch {
      // Fallback to local storage removal below
    }
    const items = readStorage().filter((item) => item.id !== id);
    writeStorage(items);
  },
};
