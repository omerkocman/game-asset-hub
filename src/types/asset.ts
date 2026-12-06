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
  downloadCount: number;
  authorName: string;
  createdAt: string;
}

export interface CreateAssetInput {
  title: string;
  shortDescription: string;
  description: string;
  category: AssetCategory;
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
  authorName: string;
}
