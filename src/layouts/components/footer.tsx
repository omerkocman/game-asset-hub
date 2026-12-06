import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { Logo } from 'src/components/logo';
import { Iconify } from 'src/components/iconify';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={(theme) => ({
        mt: 'auto',
        py: 5,
        borderTop: `1px solid ${theme.vars.palette.divider}`,
        bgcolor: 'background.paper',
      })}
    >
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Box sx={{ mb: 1.5 }}>
              <Logo />
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, maxWidth: 340 }}>
              Bağımsız ve profesyonel oyun geliştiricileri için 3D modeller, 2D arayüz kitleri, ses
              efektleri ve shader paketleri sunan dijital varlık paylaşım platformu.
            </Typography>
            <Stack direction="row" spacing={1}>
              <IconButton
                size="small"
                component="a"
                href="https://github.com/omerkocman/game-asset-hub"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Iconify icon="socials:github" width={20} />
              </IconButton>
              <IconButton
                size="small"
                component="a"
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Iconify icon="socials:linkedin" width={20} />
              </IconButton>
              <IconButton
                size="small"
                component="a"
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <Iconify icon="socials:twitter" width={20} />
              </IconButton>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              Hızlı Bağlantılar
            </Typography>
            <Stack spacing={1}>
              <Link component={RouterLink} href="/assets" color="text.secondary" variant="body2">
                Asset Kütüphanesi
              </Link>
              <Link
                component={RouterLink}
                href="/announcements"
                color="text.secondary"
                variant="body2"
              >
                Duyurular ve Kampanyalar
              </Link>
              <Link component={RouterLink} href="/stats" color="text.secondary" variant="body2">
                Ekosistem İstatistikleri
              </Link>
              <Link component={RouterLink} href="/about" color="text.secondary" variant="body2">
                Hakkımızda
              </Link>
              <Link component={RouterLink} href="/contact" color="text.secondary" variant="body2">
                İletişim
              </Link>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 5 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
              İletişim Bilgileri
            </Typography>
            <Stack spacing={1.25}>
              <Stack direction="row" spacing={1} alignItems="flex-start">
                <Iconify
                  icon="solar:map-point-bold-duotone"
                  width={18}
                  sx={{ color: 'primary.main', mt: 0.25, flexShrink: 0 }}
                />
                <Typography variant="body2" color="text.secondary">
                  Kocaeli Üniversitesi Umuttepe Yerleşkesi, Teknoloji Fakültesi B Blok, 41001 İzmit
                  / Kocaeli
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <Iconify
                  icon="solar:phone-bold-duotone"
                  width={18}
                  sx={{ color: 'primary.main', flexShrink: 0 }}
                />
                <Typography variant="body2" color="text.secondary">
                  +90 (262) 303 22 00
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <Iconify
                  icon="solar:letter-bold-duotone"
                  width={18}
                  sx={{ color: 'primary.main', flexShrink: 0 }}
                />
                <Typography variant="body2" color="text.secondary">
                  destek@forgepixel.io
                </Typography>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={1}
        >
          <Typography variant="caption" color="text.secondary">
            © {new Date().getFullYear()} ForgePixel. Tüm hakları saklıdır.
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Tasarım ve Geliştirme: Ömer Koçman — Bilişim Sistemleri Mühendisliği
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
