import type { IconifyName } from 'src/components/iconify';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

const VALUES: { title: string; description: string; icon: IconifyName }[] = [
  {
    title: 'Geliştirici Odaklı Mimari',
    description:
      'Her dijital varlık Unity, Unreal Engine ve Godot gibi popüler oyun motorlarında ek dönüştürme gerektirmeden çalışacak standartlarda hazırlanır.',
    icon: 'solar:gamepad-bold-duotone',
  },
  {
    title: 'Şeffaf Lisanslama',
    description:
      'Ticari, standart ve açık kaynak lisans sınırları açıkça belirtilir; bağımsız stüdyolar ve öğrenci ekipleri güvenle yayın alabilir.',
    icon: 'solar:shield-check-bold',
  },
  {
    title: 'Topluluk ve Stüdyo Desteği',
    description:
      'İçerik üreticilerine %85 gelir paylaşımı ve üniversite oyun geliştirme topluluklarına ücretsiz başlangıç paketleri sunulur.',
    icon: 'solar:users-group-rounded-bold-duotone',
  },
];

export function AboutView() {
  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h4">Hakkımızda</Typography>
        <Typography variant="body2" color="text.secondary">
          Oyun geliştirme süreçlerini hızlandırmak için kurulan dijital varlık ekosistemi.
        </Typography>
      </Stack>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card sx={{ p: { xs: 3, md: 4 }, height: 1 }}>
            <Label
              color="primary"
              variant="soft"
              startIcon={<Iconify icon="solar:buildings-2-bold-duotone" width={15} />}
              sx={{ mb: 2 }}
            >
              ForgePixel Hikayesi
            </Label>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Bağımsız Geliştiricilerden Büyük Stüdyolara Ortak Üretim Merkezi
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              ForgePixel, oyun geliştiricilerinin prototipten son sürüme kadar ihtiyaç duyduğu
              yüksek kaliteli 3D modelleri, 2D arayüz kitlerini, ses arşivlerini ve shader
              paketlerini tek bir çatıda buluşturmak amacıyla Kocaeli merkezli olarak kuruldu.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Alanında uzman 3D sanatçılar, ses mühendisleri ve oyun motoru geliştiricileriyle
              birlikte her paketi performans, poligon bütçesi ve çoklu motor uyumluluğu açısından
              test ederek yayınlıyoruz.
            </Typography>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Card sx={{ overflow: 'hidden', height: 1, minHeight: 280 }}>
            <Box
              component="img"
              src="/assets/images/game-assets/cyberpunk-alley-3d.jpg"
              alt="ForgePixel Stüdyo"
              sx={{ width: 1, height: 1, objectFit: 'cover', display: 'block' }}
            />
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {VALUES.map((item) => (
          <Grid key={item.title} size={{ xs: 12, md: 4 }}>
            <Card sx={{ p: 3, height: 1 }}>
              <Stack spacing={1.5}>
                <Iconify icon={item.icon} width={30} sx={{ color: 'primary.main' }} />
                <Typography variant="h6">{item.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {item.description}
                </Typography>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>
    </DashboardContent>
  );
}
