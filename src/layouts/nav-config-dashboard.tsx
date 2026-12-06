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
    title: 'Asset Kütüphanesi',
    path: '/assets',
    icon: <Iconify icon="solar:gamepad-bold-duotone" width={22} />,
    children: [
      {
        title: 'Tüm Paketler',
        path: '/assets',
        icon: <Iconify icon="solar:cart-3-bold" width={16} />,
      },
      {
        title: '3D Modeller',
        path: '/assets/3d-models',
        icon: <Iconify icon="solar:box-bold-duotone" width={16} />,
      },
      {
        title: '2D & UI Kitleri',
        path: '/assets/2d-ui',
        icon: <Iconify icon="solar:layers-bold-duotone" width={16} />,
      },
      {
        title: 'Ses & Müzik',
        path: '/assets/audio',
        icon: <Iconify icon="solar:music-notes-bold-duotone" width={16} />,
      },
      {
        title: 'VFX & Shader',
        path: '/assets/vfx-shaders',
        icon: <Iconify icon="solar:magic-stick-3-bold-duotone" width={16} />,
      },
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
    title: 'Üretim Birimleri',
    path: '/units',
    icon: <Iconify icon="solar:users-group-rounded-bold-duotone" width={22} />,
    children: [
      { title: 'Tüm Birimler', path: '/units' },
      { title: '3D Sanat Birimi', path: '/units/3d-art' },
      { title: 'Motor & Araç Birimi', path: '/units/engine-tools' },
      { title: 'Ses Tasarım Birimi', path: '/units/audio-lab' },
      { title: 'Kalite & Lisans Birimi', path: '/units/qa-licensing' },
    ],
  },
  {
    title: 'İstatistikler',
    path: '/stats',
    icon: <Iconify icon="solar:chart-2-bold-duotone" width={22} />,
  },
  {
    title: 'Hakkımızda',
    path: '/about',
    icon: <Iconify icon="solar:buildings-2-bold-duotone" width={22} />,
  },
  {
    title: 'Misyon & Vizyon',
    path: '/mission-vision',
    icon: <Iconify icon="solar:flag-bold-duotone" width={22} />,
  },
  {
    title: 'İletişim',
    path: '/contact',
    icon: <Iconify icon="solar:letter-bold-duotone" width={22} />,
  },
  {
    title: 'Yönetim Paneli',
    path: '/admin',
    icon: <Iconify icon="solar:shield-keyhole-bold-duotone" width={22} />,
  },
];
