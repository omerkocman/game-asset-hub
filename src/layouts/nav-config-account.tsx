import { Iconify } from 'src/components/iconify';

import type { AccountPopoverProps } from './components/account-popover';

export const _account: AccountPopoverProps['data'] = [
  {
    label: 'Profilim',
    href: '/profile',
    icon: <Iconify width={22} icon="solar:users-group-rounded-bold-duotone" />,
  },
  {
    label: 'Ürünlerim',
    href: '/my-products',
    icon: <Iconify width={22} icon="solar:box-bold-duotone" />,
  },
  {
    label: 'Ayarlar',
    href: '/settings',
    icon: <Iconify width={22} icon="solar:settings-bold-duotone" />,
  },
  {
    label: 'Yönetim Paneli',
    href: '/admin',
    icon: <Iconify width={22} icon="solar:shield-keyhole-bold-duotone" />,
  },
];
