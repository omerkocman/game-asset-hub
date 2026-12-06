export type AssetCategory = '3d-models' | '2d-ui' | 'audio' | 'vfx-shaders';

export type GameEngine = 'Unity' | 'Unreal Engine' | 'Godot' | 'Blender';

export type LicenseType = 'Standart' | 'Ticari' | 'Açık Kaynak';

export interface AssetItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  category: AssetCategory;
  subCategory: string;
  price: number;
  currency: 'TRY' | 'USD';
  engineCompatibility: GameEngine[];
  fileFormats: string[];
  fileSizeMb: number;
  licenseType: LicenseType;
  features: string[];
  thumbnailUrl: string;
  galleryUrls: string[];
  featured: boolean;
  spotlight?: boolean;
  downloadCount: number;
  authorName: string;
  authorSlug: string;
  authorAvatarUrl?: string;
  createdAt: string;
}

export interface CreateAssetInput {
  title: string;
  shortDescription: string;
  description: string;
  category: AssetCategory;
  subCategory?: string;
  price: number;
  currency?: 'TRY' | 'USD';
  engineCompatibility: GameEngine[];
  fileFormats: string[];
  fileSizeMb: number;
  licenseType: LicenseType;
  features: string[];
  thumbnailUrl: string;
  galleryUrls?: string[];
  featured?: boolean;
  spotlight?: boolean;
  authorName: string;
  authorSlug?: string;
  authorAvatarUrl?: string;
}
