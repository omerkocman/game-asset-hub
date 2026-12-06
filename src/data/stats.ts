import type { PlatformStats } from 'src/types';

export const INITIAL_PLATFORM_STATS: PlatformStats = {
  summaryMetrics: [
    {
      id: 'total-assets',
      title: 'Toplam Dijital Asset',
      total: 1284,
      percent: 14.2,
      color: 'primary',
      iconPath: '/assets/icons/glass/ic-glass-bag.svg',
      categories: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu'],
      series: [720, 790, 860, 930, 1020, 1110, 1195, 1284],
    },
    {
      id: 'active-devs',
      title: 'Aktif Geliştirici',
      total: 18450,
      percent: 9.8,
      color: 'secondary',
      iconPath: '/assets/icons/glass/ic-glass-users.svg',
      categories: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu'],
      series: [11200, 12100, 13400, 14300, 15600, 16500, 17400, 18450],
    },
    {
      id: 'total-downloads',
      title: 'Toplam İndirme',
      total: 142600,
      percent: 21.5,
      color: 'warning',
      iconPath: '/assets/icons/glass/ic-glass-buy.svg',
      categories: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu'],
      series: [62000, 74000, 85000, 96000, 109000, 121000, 132000, 142600],
    },
    {
      id: 'partner-studios',
      title: 'Üretici Stüdyo',
      total: 96,
      percent: 6.4,
      color: 'error',
      iconPath: '/assets/icons/glass/ic-glass-message.svg',
      categories: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu'],
      series: [54, 60, 66, 71, 78, 84, 90, 96],
    },
  ],
  categoryDistribution: [
    { label: '3D Modeller', value: 485 },
    { label: '2D & UI Kitleri', value: 360 },
    { label: 'Ses & Müzik', value: 245 },
    { label: 'VFX & Shader', value: 194 },
  ],
  monthlyDownloads: {
    categories: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
    series: [
      { name: 'Ücretsiz Paketler', data: [4200, 4800, 5100, 5900, 6400, 7100, 7800, 8200, 8600, 9100, 9800, 10600] },
      { name: 'Ticari Paketler', data: [2100, 2450, 2900, 3150, 3600, 4050, 4400, 4950, 5300, 5850, 6400, 7150] },
    ],
  },
  engineAdoption: {
    categories: ['Unity', 'Unreal Engine', 'Godot', 'Blender', 'FMOD / Wwise'],
    series: [
      { name: '2025', data: [480, 390, 210, 310, 140] },
      { name: '2026', data: [640, 530, 385, 420, 215] },
    ],
  },
  qualityMetrics: {
    categories: ['Optimizasyon', 'Dokümantasyon', 'Motor Uyumu', 'Güncelleme', 'Lisans Netliği', 'Destek'],
    series: [
      { name: '3D Modeller', data: [92, 85, 95, 88, 96, 90] },
      { name: '2D & UI Kitleri', data: [96, 90, 92, 86, 98, 92] },
      { name: 'Ses & VFX', data: [89, 84, 90, 91, 95, 88] },
    ],
  },
};
