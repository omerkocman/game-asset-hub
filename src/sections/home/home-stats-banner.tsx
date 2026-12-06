import type { IconifyName } from 'src/components/iconify';

import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Iconify } from 'src/components/iconify';

const METRICS: { label: string; value: string; icon: IconifyName }[] = [
  { label: 'Dijital Asset Paketi', value: '1.284+', icon: 'solar:box-bold-duotone' },
  { label: 'Aktif Geliştirici', value: '18.450+', icon: 'solar:users-group-rounded-bold-duotone' },
  { label: 'Toplam İndirme', value: '142.600+', icon: 'solar:download-minimalistic-bold' },
  { label: 'Aktif Üretici', value: '96', icon: 'solar:pen-bold' },
];

export function HomeStatsBanner() {
  return (
    <Card
      sx={(theme) => ({
        p: { xs: 3, md: 4 },
        color: 'common.white',
        background: `linear-gradient(135deg, ${theme.vars.palette.grey[900]} 0%, ${theme.vars.palette.primary.darker} 100%)`,
      })}
    >
      <Grid container spacing={3} alignItems="center">
        <Grid size={{ xs: 12, lg: 4 }}>
          <Typography variant="h4" sx={{ mb: 1, color: 'common.white' }}>
            Büyüyen Oyun Geliştirici Ekosistemi
          </Typography>
          <Typography
            variant="body2"
            sx={(theme) => ({
              mb: 2.5,
              color: varAlpha(theme.vars.palette.common.whiteChannel, 0.78),
            })}
          >
            Kategori dağılımı, aylık indirme trendleri ve oyun motoru uyumluluk raporlarını canlı
            grafiklerle inceleyin.
          </Typography>
          <Button
            component={RouterLink}
            href="/stats"
            variant="contained"
            color="primary"
            startIcon={<Iconify icon="solar:chart-2-bold-duotone" width={18} />}
          >
            Sayılarla ForgePixel&apos;i İncele
          </Button>
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Grid container spacing={2}>
            {METRICS.map((item) => (
              <Grid key={item.label} size={{ xs: 6, sm: 3 }}>
                <Box
                  sx={(theme) => ({
                    p: 2.25,
                    height: 1,
                    borderRadius: 1.5,
                    bgcolor: varAlpha(theme.vars.palette.common.whiteChannel, 0.08),
                    border: `1px solid ${varAlpha(theme.vars.palette.common.whiteChannel, 0.12)}`,
                  })}
                >
                  <Stack spacing={1}>
                    <Iconify icon={item.icon} width={26} sx={{ color: 'primary.light' }} />
                    <Typography variant="h4" sx={{ color: 'common.white' }}>
                      {item.value}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={(theme) => ({
                        color: varAlpha(theme.vars.palette.common.whiteChannel, 0.74),
                      })}
                    >
                      {item.label}
                    </Typography>
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Grid>
    </Card>
  );
}
