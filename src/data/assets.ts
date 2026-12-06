import type { AssetItem, AssetCategory } from 'src/types';

export const ASSET_CATEGORY_LABELS: Record<AssetCategory, string> = {
  '3d-models': '3D',
  '2d-ui': '2D',
  audio: 'Sounds',
  'vfx-shaders': 'VFX',
};

export type CategoryTreeNode = {
  key: AssetCategory;
  label: string;
  subCategories: { key: string; label: string }[];
};

export const ASSET_CATEGORY_TREE: CategoryTreeNode[] = [
  {
    key: '3d-models',
    label: '3D',
    subCategories: [
      { key: 'environments', label: 'Çevre & Sahneler' },
      { key: 'characters', label: 'Karakterler & Animasyon' },
      { key: 'props', label: 'Objeler & Props' },
      { key: 'architecture', label: 'Mimari & Şehir' },
    ],
  },
  {
    key: '2d-ui',
    label: '2D',
    subCategories: [
      { key: 'gui-hud', label: 'GUI & HUD Arayüz' },
      { key: 'sprites', label: 'Karakter & Spritelar' },
      { key: 'tilesets', label: 'Tileset & Zindanlar' },
      { key: 'icons', label: 'İkon & Vektörler' },
    ],
  },
  {
    key: 'audio',
    label: 'Sounds',
    subCategories: [
      { key: 'soundtrack', label: 'Müzik & Soundtrack' },
      { key: 'sfx', label: 'Ses Efektleri (SFX)' },
      { key: 'ambient', label: 'Atmosfer & Ortam' },
    ],
  },
  {
    key: 'vfx-shaders',
    label: 'VFX',
    subCategories: [
      { key: 'particles', label: 'Parçacık Efektleri' },
      { key: 'shaders', label: 'Shader Graph' },
      { key: 'magic', label: 'Büyü & Aksiyon' },
    ],
  },
];

export function getSubCategoryLabel(category: AssetCategory, subKey: string): string {
  const node = ASSET_CATEGORY_TREE.find((item) => item.key === category);
  return node?.subCategories.find((sub) => sub.key === subKey)?.label ?? subKey;
}

export const INITIAL_ASSETS: AssetItem[] = [
  {
    id: 'asset-1',
    slug: 'low-poly-fantasy-kingdom-pack',
    title: 'Low-Poly Fantastik Krallık 3D Paketi',
    shortDescription:
      'RPG ve strateji oyunları için 185+ modüler kale, köy evi, doğa ve karakter modeli.',
    description:
      'Unity, Unreal Engine ve Godot için optimize edilmiş, tek renk paleti dokusu kullanan yüksek performanslı low-poly çevre ve yapı seti. Mobil ve masaüstü projelerde düşük draw-call ile akıcı kare hızı sunar.',
    category: '3d-models',
    subCategory: 'environments',
    price: 649,
    currency: 'TRY',
    engineCompatibility: ['Unity', 'Unreal Engine', 'Godot', 'Blender'],
    fileFormats: ['.fbx', '.glb', '.blend', '.png'],
    fileSizeMb: 420,
    licenseType: 'Ticari',
    features: [
      '185 adet modüler 3D model ve sahne parçası',
      'URP, HDRP ve Built-in Render Pipeline uyumu',
      'Hazır demo sahnesi ve ışıklandırma profilleri',
      'LOD0-LOD2 seviye desteği',
    ],
    thumbnailUrl: '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
    galleryUrls: [
      '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
      '/assets/images/game-assets/cyberpunk-alley-3d.jpg',
      '/assets/images/game-assets/magic-vfx-shaders.svg',
    ],
    featured: true,
    downloadCount: 1480,
    authorName: 'Ömer Koçman',
    authorSlug: 'omer-kocman',
    authorAvatarUrl: '/assets/images/avatar/avatar-25.webp',
    createdAt: '2026-11-28T10:00:00Z',
  },
  {
    id: 'asset-2',
    slug: 'sci-fi-hud-interface-kit',
    title: 'Sci-Fi HUD & Envanter Arayüz Kiti',
    shortDescription:
      'FPS ve uzay simülasyonları için 320+ vektör ikon, radar, sağlık barı ve menü bileşeni.',
    description:
      '4K çözünürlükte katmanlı PSD, SVG ve hazır prefab dosyaları içeren kapsamlı bilim kurgu oyun arayüz paketi. Envanter, görev günlüğü, yetenek ağacı ve ayar ekranları dahildir.',
    category: '2d-ui',
    subCategory: 'gui-hud',
    price: 390,
    currency: 'TRY',
    engineCompatibility: ['Unity', 'Unreal Engine', 'Godot'],
    fileFormats: ['.png', '.svg', '.psd', '.unitypackage'],
    fileSizeMb: 185,
    licenseType: 'Ticari',
    features: [
      '320+ vektör tabanlı oyun ikonu',
      '18 hazır ekran şablonu (envanter, harita, mağaza)',
      '9-slice uyumlu ölçeklenebilir panel çerçeveleri',
      'Açık ve koyu tema renk varyasyonları',
    ],
    thumbnailUrl: '/assets/images/game-assets/scifi-hud-ui.svg',
    galleryUrls: [
      '/assets/images/game-assets/scifi-hud-ui.svg',
      '/assets/images/game-assets/cyberpunk-alley-3d.jpg',
    ],
    featured: true,
    downloadCount: 2140,
    authorName: 'Ömer Koçman',
    authorSlug: 'omer-kocman',
    authorAvatarUrl: '/assets/images/avatar/avatar-25.webp',
    createdAt: '2026-11-22T14:30:00Z',
  },
  {
    id: 'asset-3',
    slug: 'epic-orchestral-rpg-soundtrack',
    title: 'Epik Orkestral RPG Müzik ve SFX Arşivi',
    shortDescription:
      '24 döngüye uyumlu orkestral tema müziği ve 140+ savaş, büyü, atmosfer ses efekti.',
    description:
      'Fantezi ve aksiyon RPG oyunları için kaydedilmiş, kesintisiz loop özellikli yüksek kaliteli WAV parçaları. Boss savaşları, kasaba atmosferi ve menüler için katmanlı stem dosyaları içerir.',
    category: 'audio',
    subCategory: 'soundtrack',
    price: 499,
    currency: 'TRY',
    engineCompatibility: ['Unity', 'Unreal Engine', 'Godot'],
    fileFormats: ['.wav', '.ogg', '.mp3'],
    fileSizeMb: 960,
    licenseType: 'Ticari',
    features: [
      '24-bit / 48 kHz stüdyo kalitesinde WAV dosyaları',
      '24 döngüye hazır müzik parçası ve stem katmanları',
      '140+ kılıç, büyü, arayüz ve çevre ses efekti',
      'Telifsiz yayın ve ticari proje lisansı',
    ],
    thumbnailUrl: '/assets/images/game-assets/rpg-audio-pack.jpg',
    galleryUrls: [
      '/assets/images/game-assets/rpg-audio-pack.jpg',
      '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
    ],
    featured: true,
    downloadCount: 985,
    authorName: 'Mert Demir',
    authorSlug: 'mert-demir',
    authorAvatarUrl: '/assets/images/avatar/avatar-9.webp',
    createdAt: '2026-11-18T09:15:00Z',
  },
  {
    id: 'asset-4',
    slug: 'stylized-magic-vfx-shader-bundle',
    title: 'Stilize Büyü VFX ve Shader Paketi',
    shortDescription:
      'Ateş, buz, yıldırım ve portal efektleri için 65+ hazır parçacık sistemi ve Shader Graph.',
    description:
      'Shader Graph ve Niagara ile üretilmiş, renk ve yoğunluk parametreleri tek tıkla özelleştirilebilen stilize görsel efekt koleksiyonu.',
    category: 'vfx-shaders',
    subCategory: 'magic',
    price: 540,
    currency: 'TRY',
    engineCompatibility: ['Unity', 'Unreal Engine'],
    fileFormats: ['.unitypackage', '.uasset', '.png'],
    fileSizeMb: 310,
    licenseType: 'Standart',
    features: [
      '65+ hazır büyü, darbe ve aura parçacık efekti',
      'Özelleştirilebilir su, alev ve kalkan shaderları',
      'Mobil GPU dostu optimizasyon profili',
      'Örnek sahne ve kullanım dokümantasyonu',
    ],
    thumbnailUrl: '/assets/images/game-assets/magic-vfx-shaders.svg',
    galleryUrls: [
      '/assets/images/game-assets/magic-vfx-shaders.svg',
      '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
    ],
    featured: true,
    downloadCount: 1260,
    authorName: 'Selin Yılmaz',
    authorSlug: 'selin-yilmaz',
    authorAvatarUrl: '/assets/images/avatar/avatar-2.webp',
    createdAt: '2026-11-12T16:45:00Z',
  },
  {
    id: 'asset-5',
    slug: 'cyberpunk-modular-alley-3d',
    title: 'Cyberpunk Modüler Sokak ve Neon 3D Seti',
    shortDescription:
      'Gece şehir sahneleri için PBR dokulu 120+ bina cephesi, neon tabela ve sokak objesi.',
    description:
      'Gerçekçi ışık yansımaları ve 4K PBR dokularla hazırlanmış modüler şehir ortamı. Birinci ve üçüncü şahıs aksiyon oyunları için hazır çarpışma (collider) yapılarıyla gelir.',
    category: '3d-models',
    subCategory: 'architecture',
    price: 790,
    currency: 'TRY',
    engineCompatibility: ['Unreal Engine', 'Unity', 'Blender'],
    fileFormats: ['.fbx', '.uasset', '.blend'],
    fileSizeMb: 1240,
    licenseType: 'Ticari',
    features: [
      '120+ modüler mimari yapı ve sokak aksesuarı',
      '4K PBR (Albedo, Normal, Roughness, Emission) dokular',
      'Animasyonlu neon tabela shaderları',
    ],
    thumbnailUrl: '/assets/images/game-assets/cyberpunk-alley-3d.jpg',
    galleryUrls: [
      '/assets/images/game-assets/cyberpunk-alley-3d.jpg',
      '/assets/images/game-assets/scifi-hud-ui.svg',
    ],
    featured: false,
    spotlight: true,
    downloadCount: 830,
    authorName: 'Kerem Aydın',
    authorSlug: 'kerem-aydin',
    authorAvatarUrl: '/assets/images/avatar/avatar-4.webp',
    createdAt: '2026-11-05T11:20:00Z',
  },
  {
    id: 'asset-6',
    slug: 'pixel-art-roguelike-dungeon-pack',
    title: 'Pixel Art Roguelike Zindan ve Karakter Seti',
    shortDescription:
      '2D platform ve roguelike oyunlar için animasyonlu karakterler, tileset ve boss spriteları.',
    description:
      '16x16 ve 32x32 ölçeğinde el çizimi zindan karoları, 8 farklı düşman sınıfı, tuzaklar, sandıklar ve saldırı animasyonları içeren eksiksiz 2D sprite paketi.',
    category: '2d-ui',
    subCategory: 'tilesets',
    price: 0,
    currency: 'TRY',
    engineCompatibility: ['Godot', 'Unity'],
    fileFormats: ['.png', '.aseprite', '.json'],
    fileSizeMb: 48,
    licenseType: 'Açık Kaynak',
    features: [
      'Aseprite kaynak dosyaları ve hazır sprite sheetler',
      'Otomatik tilemap kurulumuna uygun zindan seti',
      'CC0 / Açık kaynak ticari kullanım izni',
    ],
    thumbnailUrl: '/assets/images/game-assets/pixel-dungeon-2d.svg',
    galleryUrls: [
      '/assets/images/game-assets/pixel-dungeon-2d.svg',
      '/assets/images/game-assets/magic-vfx-shaders.svg',
    ],
    featured: false,
    spotlight: true,
    downloadCount: 3420,
    authorName: 'Zeynep Kaya',
    authorSlug: 'zeynep-kaya',
    authorAvatarUrl: '/assets/images/avatar/avatar-7.webp',
    createdAt: '2026-10-29T08:00:00Z',
  },
  {
    id: 'asset-7',
    slug: 'sci-fi-ui-sfx-collection',
    title: 'Fütüristik Arayüz ve Mekanik SFX Paketi',
    shortDescription:
      'Menü tıklamaları, hologram açılışları, lazer ve uzay gemisi kokpit ses efektleri.',
    description:
      'Bilim kurgu arayüzleri ve aksiyon oyunları için tasarlanmış 220+ yüksek netlikte kısa ses efekti. Unity Audio Mixer ve FMOD için klasörlenmiş teslimat.',
    category: 'audio',
    subCategory: 'sfx',
    price: 0,
    currency: 'TRY',
    engineCompatibility: ['Unity', 'Unreal Engine', 'Godot'],
    fileFormats: ['.wav', '.ogg'],
    fileSizeMb: 290,
    licenseType: 'Açık Kaynak',
    features: [
      '220+ arayüz, bildirim ve mekanik kapı ses efekti',
      'Temiz 48 kHz mono ve stereo WAV çıktıları',
      'Sıfır gürültülü stüdyo kaydı',
    ],
    thumbnailUrl: '/assets/images/game-assets/scifi-hud-ui.svg',
    galleryUrls: ['/assets/images/game-assets/scifi-hud-ui.svg'],
    featured: false,
    downloadCount: 1120,
    authorName: 'Mert Demir',
    authorSlug: 'mert-demir',
    authorAvatarUrl: '/assets/images/avatar/avatar-9.webp',
    createdAt: '2026-10-21T13:10:00Z',
  },
  {
    id: 'asset-8',
    slug: 'stylized-water-foliage-shaders',
    title: 'Stilize Su, Rüzgar ve Yaprak Shader Seti',
    shortDescription:
      'URP ve Godot için köpüklü su, dinamik çim salınımı ve atmosferik sis shaderları.',
    description:
      'Açık dünya ve keşif oyunları için hafif GPU tüketimli stilize çevre shader koleksiyonu. Renk gradyanı, dalga yüksekliği ve rüzgar yönü materyal panelinden ayarlanabilir.',
    category: 'vfx-shaders',
    subCategory: 'shaders',
    price: 0,
    currency: 'TRY',
    engineCompatibility: ['Unity', 'Godot'],
    fileFormats: ['.unitypackage', '.png'],
    fileSizeMb: 140,
    licenseType: 'Ticari',
    features: [
      'Derinlik ve kıyı köpüğü destekli stilize su shaderı',
      'Vertex tabanlı rüzgarlı çim ve ağaç salınımı',
      'Hazır URP demo sahnesi',
    ],
    thumbnailUrl: '/assets/images/game-assets/fantasy-kingdom-3d.jpg',
    galleryUrls: ['/assets/images/game-assets/fantasy-kingdom-3d.jpg'],
    featured: false,
    downloadCount: 1640,
    authorName: 'Selin Yılmaz',
    authorSlug: 'selin-yilmaz',
    authorAvatarUrl: '/assets/images/avatar/avatar-2.webp',
    createdAt: '2026-10-14T10:00:00Z',
  },
];
