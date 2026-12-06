import { Iconify } from 'src/components/iconify';

import type { AccountPopoverProps } from './components/account-popover';

export const _account: AccountPopoverProps['data'] = [
  {
    label: 'Ana Sayfa',
    href: '/',
    icon: <Iconify width={22} icon="solar:home-angle-bold-duotone" />,
  },
  {
    label: 'Yönetim Paneli',
    href: '/admin',
    icon: <Iconify width={22} icon="solar:shield-keyhole-bold-duotone" />,
  },
  {
    label: 'İletişim',
    href: '/contact',
    icon: <Iconify width={22} icon="solar:letter-bold-duotone" />,
  },
];
