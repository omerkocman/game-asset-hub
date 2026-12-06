import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export type NavChildItem = {
  title: string;
  path: string;
  icon?: React.ReactNode;
};

export type NavItem = {
  title: string;
  path: string;
  icon: React.ReactNode;
  info?: React.ReactNode;
  children?: NavChildItem[];
};

export const navData: NavItem[] = [
  {
    title: 'Ana Sayfa',
    path: '/',
    icon: <Iconify icon="solar:home-angle-bold-duotone" width={22} />,
  },
  {
    title: 'Assetler',
    path: '/assets',
    icon: <Iconify icon="solar:gamepad-bold-duotone" width={22} />,
    children: [
      {
        title: 'Tümü',
        path: '/assets',
        icon: <Iconify icon="solar:cart-3-bold" width={16} />,
      },
      {
        title: '3D Modeller',
        path: '/assets/3d-models',
        icon: <Iconify icon="solar:box-bold-duotone" width={16} />,
      },
      {
        title: '2D Assetler',
        path: '/assets/2d-ui',
        icon: <Iconify icon="solar:layers-bold-duotone" width={16} />,
      },
      {
        title: 'Ses & Müzik',
        path: '/assets/audio',
        icon: <Iconify icon="solar:music-notes-bold-duotone" width={16} />,
      },
      {
        title: 'VFX',
        path: '/assets/vfx-shaders',
        icon: <Iconify icon="solar:magic-stick-3-bold-duotone" width={16} />,
      },
    ],
  },
  {
    title: 'Birimlerimiz',
    path: '/units',
    icon: <Iconify icon="solar:shield-check-bold" width={22} />,
    children: [
      { title: 'Tüm Birimler', path: '/units' },
      { title: '3D Modelleme Birimi', path: '/units/3d-art' },
      { title: 'Motor & Araç Birimi', path: '/units/engine-tools' },
      { title: 'Ses Tasarımı Birimi', path: '/units/audio-lab' },
      { title: 'Kalite & Lisans Birimi', path: '/units/qa-licensing' },
    ],
  },
  {
    title: 'Duyurular',
    path: '/announcements',
    icon: <Iconify icon="solar:megaphone-bold" width={22} />,
    info: (
      <Label color="info" variant="inverted" startIcon={<Iconify icon="solar:bolt-bold" width={12} />}>
        Yeni
      </Label>
    ),
  },
  {
    title: 'Sayılarla Platform',
    path: '/stats',
    icon: <Iconify icon="solar:chart-2-bold-duotone" width={22} />,
  },
  {
    title: 'Hakkımızda',
    path: '/about',
    icon: <Iconify icon="solar:buildings-2-bold-duotone" width={22} />,
  },
  {
    title: 'Misyon-Vizyon',
    path: '/mission-vision',
    icon: <Iconify icon="solar:flag-bold-duotone" width={22} />,
  },
  {
    title: 'İletişim',
    path: '/contact',
    icon: <Iconify icon="solar:letter-bold-duotone" width={22} />,
  },
  {
    title: 'Proje Testi',
    path: '/proje-testi',
    icon: <Iconify icon="solar:check-circle-bold" width={22} />,
    info: (
      <Label color="success" variant="soft">
        Rehber
      </Label>
    ),
  },
  {
    title: 'Sahip Olduklarım',
    path: '/my-assets',
    icon: <Iconify icon="solar:box-bold-duotone" width={22} />,
  },
  {
    title: 'Kaydedilenler',
    path: '/saved-assets',
    icon: <Iconify icon="solar:star-bold" width={22} />,
  },
  {
    title: 'Yönetim Paneli',
    path: '/admin',
    icon: <Iconify icon="solar:shield-keyhole-bold-duotone" width={22} />,
  },
];

export const adminNavData: NavItem[] = [
  {
    title: 'Yönetim Özeti',
    path: '/admin',
    icon: <Iconify icon="solar:chart-2-bold-duotone" width={22} />,
  },
  {
    title: 'Asset & Slider Yönetimi',
    path: '/admin?tab=assets',
    icon: <Iconify icon="solar:box-bold-duotone" width={22} />,
  },
  {
    title: 'Duyuru & Dosya Yönetimi',
    path: '/admin?tab=announcements',
    icon: <Iconify icon="solar:megaphone-bold" width={22} />,
  },
  {
    title: 'Üst Şerit Duyuruları',
    path: '/admin?tab=banners',
    icon: <Iconify icon="solar:bolt-bold" width={22} />,
  },
  {
    title: 'Şikayet & Öneriler',
    path: '/admin?tab=messages',
    icon: <Iconify icon="solar:letter-bold-duotone" width={22} />,
  },
];
