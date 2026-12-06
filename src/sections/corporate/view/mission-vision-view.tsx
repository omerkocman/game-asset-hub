import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

const GOALS = [
  'Türkiye ve Avrupa genelindeki bağımsız oyun geliştiricilerine erişilebilir, optimize dijital varlık arşivi sunmak.',
  'Üniversite oyun geliştirme kulüpleri ve Game Jam katılımcılarına sürekli ücretsiz kaynak desteği sağlamak.',
  'Tüm paketlerde açık teknik dokümantasyon, LOD uyumu ve çoklu oyun motoru standartlarını korumak.',
  'Yerel 3D sanatçıları, bestecileri ve shader geliştiricilerini küresel oyun pazarıyla buluşturmak.',
];

export function MissionVisionView() {
  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h4">Misyon & Vizyon</Typography>
        <Typography variant="body2" color="text.secondary">
          ForgePixel platformunun temel amacı, ilkeleri ve uzun vadeli hedefleri.
        </Typography>
      </Stack>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: { xs: 3, md: 4 }, height: 1 }}>
            <Label
              color="info"
              variant="soft"
              startIcon={<Iconify icon="solar:flag-bold-duotone" width={15} />}
              sx={{ mb: 2 }}
            >
              Misyonumuz
            </Label>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Yaratıcı Fikirlerin Önündeki Üretim Engellerini Kaldırmak
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Oyun geliştirme ekiplerinin tekrar eden modelleme, arayüz ve ses üretimi süreçlerinde
              zaman kaybetmeden doğrudan oyun mekaniklerine ve hikayeye odaklanmasını sağlamak.
              Güvenilir lisanslama, net teknik standartlar ve erişilebilir fiyat politikasıyla her
              ölçekten geliştiriciye destek olmak.
            </Typography>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: { xs: 3, md: 4 }, height: 1 }}>
            <Label
              color="secondary"
              variant="soft"
              startIcon={<Iconify icon="solar:star-bold" width={15} />}
              sx={{ mb: 2 }}
            >
              Vizyonumuz
            </Label>
            <Typography variant="h5" sx={{ mb: 2 }}>
              Bölgenin En Güvenilir Dijital Oyun Varlık Platformu Olmak
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Açık kaynak ve ticari dijital varlık üretiminde kalite standardını belirleyen,
              geliştiricilerin hem ürün paylaşabildiği hem de teknik topluluk desteği alabildiği
              sürdürülebilir bir ekosistem inşa etmek.
            </Typography>
          </Card>
        </Grid>
      </Grid>

      <Card sx={{ p: { xs: 3, md: 4 } }}>
        <Typography variant="h6" sx={{ mb: 2.5 }}>
          Stratejik Hedeflerimiz
        </Typography>
        <Stack spacing={2}>
          {GOALS.map((goal) => (
            <Stack key={goal} direction="row" spacing={1.5} alignItems="flex-start">
              <Iconify
                icon="solar:check-circle-bold"
                width={22}
                sx={{ color: 'success.main', mt: 0.25, flexShrink: 0 }}
              />
              <Typography variant="body1" color="text.secondary">
                {goal}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Card>
    </DashboardContent>
  );
}
