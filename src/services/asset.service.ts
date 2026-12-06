import type { AssetItem, AssetCategory, CreateAssetInput } from 'src/types';

import { INITIAL_ASSETS } from 'src/data';

const STORAGE_KEY = 'forgepixel_assets_v2';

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
    return readStorage();
  },

  async getFeatured(): Promise<AssetItem[]> {
    const items = readStorage();
    return items.filter((item) => item.featured);
  },

  async getByCategory(category: AssetCategory): Promise<AssetItem[]> {
    const items = readStorage();
    return items.filter((item) => item.category === category);
  },

  async getBySlug(slug: string): Promise<AssetItem | undefined> {
    const items = readStorage();
    return items.find((item) => item.slug === slug || item.id === slug);
  },

  async create(input: CreateAssetInput): Promise<AssetItem> {
    const items = readStorage();
    const newItem: AssetItem = {
      id: `asset-${Date.now()}`,
      slug: `${createSlug(input.title)}-${Date.now().toString().slice(-4)}`,
      title: input.title,
      shortDescription: input.shortDescription,
      description: input.description,
      category: input.category,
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
      downloadCount: 0,
      authorName: input.authorName,
      createdAt: new Date().toISOString(),
    };
    writeStorage([newItem, ...items]);
    return newItem;
  },

  async toggleFeatured(id: string): Promise<void> {
    const items = readStorage().map((item) =>
      item.id === id ? { ...item, featured: !item.featured } : item
    );
    writeStorage(items);
  },

  async remove(id: string): Promise<void> {
    const items = readStorage().filter((item) => item.id !== id);
    writeStorage(items);
  },
};
