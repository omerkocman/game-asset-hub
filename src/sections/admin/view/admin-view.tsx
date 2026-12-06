import { useState } from 'react';

import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

import { AdminAssetManager } from '../admin-asset-manager';
import { AdminMessagesManager } from '../admin-messages-manager';
import { AdminAnnouncementManager } from '../admin-announcement-manager';

export function AdminView() {
  const [tab, setTab] = useState(0);

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="h4">Yönetim Paneli</Typography>
        <Typography variant="body2" color="text.secondary">
          Ana sayfa slider öğelerini, dijital asset paketlerini, çoklu dosya ekli duyuruları ve
          gelen iletişim taleplerini buradan yönetebilirsiniz.
        </Typography>
      </Stack>

      <Card sx={{ mb: 3, px: 2 }}>
        <Tabs
          value={tab}
          onChange={(_, value: number) => setTab(value)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab
            icon={<Iconify icon="solar:box-bold-duotone" width={18} />}
            iconPosition="start"
            label="Asset ve Slider Yönetimi"
          />
          <Tab
            icon={<Iconify icon="solar:megaphone-bold" width={18} />}
            iconPosition="start"
            label="Duyuru ve Kampanya Yönetimi"
          />
          <Tab
            icon={<Iconify icon="solar:letter-bold-duotone" width={18} />}
            iconPosition="start"
            label="Şikayet ve Öneriler"
          />
        </Tabs>
      </Card>

      {tab === 0 && <AdminAssetManager />}
      {tab === 1 && <AdminAnnouncementManager />}
      {tab === 2 && <AdminMessagesManager />}
    </DashboardContent>
  );
}
