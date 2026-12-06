import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { toast } from 'src/utils/toast';

import { useAuth } from 'src/contexts/auth-context';
import { DashboardContent } from 'src/layouts/dashboard';

import { Iconify } from 'src/components/iconify';

import { StatsView } from 'src/sections/stats/view/stats-view';

import { AdminAssetManager } from '../admin-asset-manager';
import { AdminBannerManager } from '../admin-banner-manager';
import { AdminMessagesManager } from '../admin-messages-manager';
import { AdminAnnouncementManager } from '../admin-announcement-manager';

type AdminTabKey = 'overview' | 'assets' | 'announcements' | 'banners' | 'messages';

const TAB_TITLES: Record<Exclude<AdminTabKey, 'overview'>, { title: string; subtitle: string }> = {
  assets: {
    title: 'Asset & Slider Yönetimi',
    subtitle: 'Yeni paket ekleyin, ana sayfa slider ve vitrin kartlarını yönetin.',
  },
  announcements: {
    title: 'Duyuru & Dosya Yönetimi',
    subtitle: 'Çoklu PDF, Word ve görsel ekli duyurular yayınlayın ve düzenleyin.',
  },
  banners: {
    title: 'Üst Şerit Duyuruları',
    subtitle: 'Sitenin en üstünde dönen duyuru şeridi mesajlarını yönetin.',
  },
  messages: {
    title: 'Şikayet & Öneriler',
    subtitle: 'İletişim formundan gelen talepleri inceleyin ve yanıtlayın.',
  },
};

function resolveTab(param: string | null): AdminTabKey {
  if (
    param === 'assets' ||
    param === 'announcements' ||
    param === 'banners' ||
    param === 'messages'
  ) {
    return param;
  }
  return 'overview';
}

export function AdminView() {
  const [searchParams] = useSearchParams();
  const { isAdmin, isAuthenticated, login } = useAuth();

  const [tab, setTab] = useState<AdminTabKey>(() => resolveTab(searchParams.get('tab')));

  useEffect(() => {
    setTab(resolveTab(searchParams.get('tab')));
  }, [searchParams]);

  const handleDemoAdminLogin = async () => {
    await login({ email: 'admin@forgepixel.io', password: 'admin123' });
    toast.success('Yönetici oturumu açıldı.');
  };

  if (!isAdmin) {
    return (
      <DashboardContent maxWidth="md">
        <Card sx={{ p: { xs: 4, md: 6 }, textAlign: 'center' }}>
          <Stack spacing={2} alignItems="center">
            <Iconify
              icon="solar:shield-keyhole-bold-duotone"
              width={54}
              sx={{ color: 'primary.main' }}
            />
            <Typography variant="h4">Yönetim Paneli Erişimi</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 460 }}>
              {isAuthenticated
                ? 'Bu alan yalnızca yönetici yetkisine sahip hesaplara açıktır. Yönetici hesabıyla geçiş yapabilirsiniz.'
                : 'Asset, slider, duyuru, üst şerit ve iletişim mesajlarını yönetmek için yönetici hesabıyla giriş yapın.'}
            </Typography>
            <Stack
              direction="row"
              spacing={1.5}
              flexWrap="wrap"
              justifyContent="center"
              sx={{ pt: 1 }}
            >
              <Button
                variant="contained"
                size="large"
                startIcon={<Iconify icon="solar:shield-keyhole-bold-duotone" width={18} />}
                onClick={handleDemoAdminLogin}
              >
                Demo Yönetici Olarak Gir
              </Button>
              <Button component={RouterLink} href="/sign-in" variant="outlined" size="large">
                Giriş Ekranına Git
              </Button>
              <Button
                component={RouterLink}
                href="/"
                variant="outlined"
                color="inherit"
                size="large"
              >
                Vitrine Dön
              </Button>
            </Stack>
          </Stack>
        </Card>
      </DashboardContent>
    );
  }

  return (
    <DashboardContent maxWidth="xl">
      {tab === 'overview' ? (
        <StatsView
          embedded
          title="Yönetim Özeti"
          subtitle="Platformdaki paket dağılımı, indirme trendleri, üretici sıralaması ve detaylı özet tabloları."
        />
      ) : (
        <>
          <Stack spacing={0.75} sx={{ mb: 3 }}>
            <Typography variant="h4">{TAB_TITLES[tab].title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {TAB_TITLES[tab].subtitle}
            </Typography>
          </Stack>

          {tab === 'assets' && <AdminAssetManager />}
          {tab === 'announcements' && <AdminAnnouncementManager />}
          {tab === 'banners' && <AdminBannerManager />}
          {tab === 'messages' && <AdminMessagesManager />}
        </>
      )}
    </DashboardContent>
  );
}
