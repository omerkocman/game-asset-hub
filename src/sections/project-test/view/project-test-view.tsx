import type { IconifyName } from 'src/components/iconify';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Typography from '@mui/material/Typography';
import LinearProgress from '@mui/material/LinearProgress';
import FormControlLabel from '@mui/material/FormControlLabel';

import { RouterLink } from 'src/routes/components';

import { toast } from 'src/utils/toast';

import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

type TestRequirement = {
  id: string;
  order: number;
  title: string;
  description: string;
  icon: IconifyName;
  primaryLink: { label: string; href: string };
  secondaryLink?: { label: string; href: string };
};

const STORAGE_KEY = 'forgepixel_project_test_checks_v1';

const REQUIREMENTS: TestRequirement[] = [
  {
    id: 'req-1',
    order: 1,
    title: 'Otomatik Slider & Ürün Detay',
    description:
      'Ana sayfada otomatik dönen vitrin sliderı, yan öne çıkan paketler ve tıklanınca açılan çoklu görselli ürün detay + satın alma/indirme akışı.',
    icon: 'solar:gallery-bold',
    primaryLink: { label: 'Ana Sayfayı Test Et', href: '/' },
    secondaryLink: { label: 'Örnek Ürün Detayı', href: '/assets/detail/low-poly-fantasy-kingdom-pack' },
  },
  {
    id: 'req-2',
    order: 2,
    title: 'En Az 5 Duyuru & Modal Önizleme',
    description:
      'Ana sayfada güncel duyuru listesi ve tıklanan duyurunun sayfa içi modalda PDF/Word/Görsel ekleriyle birlikte doğrudan görüntülenmesi.',
    icon: 'solar:megaphone-bold',
    primaryLink: { label: 'Duyuruları Test Et', href: '/#duyurular' },
  },
  {
    id: 'req-3',
    order: 3,
    title: 'Daha Fazla Sayfası & Yeniden Eskiye Sıralama',
    description:
      'Tüm duyuruların tarihe göre yeniden eskiye sıralandığı, arama ve kategori filtreli duyuru arşivi ve tek tıkla detay modalı.',
    icon: 'solar:clock-circle-outline',
    primaryLink: { label: 'Duyuru Arşivine Git', href: '/announcements' },
  },
  {
    id: 'req-4',
    order: 4,
    title: 'Assetler & Birimlerimiz Alt Menüler',
    description:
      'Üst menüde "Assetler" (Tümü, 3D Modeller, 2D Assetler, Ses & Müzik, VFX) ve "Birimlerimiz" açılır alt menüleri ile uyumlu mobil çekmece menüsü.',
    icon: 'solar:layers-bold-duotone',
    primaryLink: { label: 'Asset Kütüphanesi', href: '/assets' },
    secondaryLink: { label: 'Birimlerimiz', href: '/units' },
  },
  {
    id: 'req-5',
    order: 5,
    title: 'Tek Tıklama Kurumsal Sayfalar',
    description:
      'Üst menüden tek tıklamayla erişilen bağımsız Hakkımızda, Misyon-Vizyon, Sayılarla Platform ve İletişim sayfaları.',
    icon: 'solar:buildings-2-bold-duotone',
    primaryLink: { label: 'Hakkımızda', href: '/about' },
    secondaryLink: { label: 'Misyon-Vizyon', href: '/mission-vision' },
  },
  {
    id: 'req-6',
    order: 6,
    title: 'Google Harita & Şikayet/Öneri Formu',
    description:
      'İletişim sayfasında gömülü Google Harita konumu, kurumsal iletişim bilgileri ve yönetim paneline canlı düşen Şikayet & Öneri formu.',
    icon: 'solar:map-point-bold-duotone',
    primaryLink: { label: 'İletişim Sayfasını Test Et', href: '/contact' },
  },
  {
    id: 'req-7',
    order: 7,
    title: 'Sayılarla Platform Grafikleri',
    description:
      'Herkese açık "Sayılarla ForgePixel" sayfasında dönem filtreli özet kartlar, çoklu seçim (multi-select) destekli ApexCharts grafikleri ve özet tablo.',
    icon: 'solar:chart-2-bold-duotone',
    primaryLink: { label: 'Sayılarla ForgePixel', href: '/stats' },
  },
  {
    id: 'req-8',
    order: 8,
    title: 'Admin Paneli & PDF/Word/Resim Yükleme',
    description:
      'Ayrı DashboardLayout sol menüsüyle yönetim paneli: Asset & Slider yönetimi, çoklu PDF/Word/Görsel ekli duyuru oluşturma, üst şerit ve gelen mesajlar.',
    icon: 'solar:shield-keyhole-bold-duotone',
    primaryLink: { label: 'Admin Paneline Git', href: '/admin' },
    secondaryLink: { label: 'Duyuru & Dosya Yükleme', href: '/admin?tab=announcements' },
  },
  {
    id: 'req-9',
    order: 9,
    title: 'Sabit Header & Footer',
    description:
      'Tüm vitrin sayfalarında yapışkan (sticky) üst bar, canlı arama çubuğu, yönetilebilir üst duyuru şeridi ve kurumsal iletişim/sosyal linkli alt bilgi (footer).',
    icon: 'solar:home-angle-bold-duotone',
    primaryLink: { label: 'Vitrin Ana Sayfası', href: '/' },
  },
  {
    id: 'req-10',
    order: 10,
    title: 'Yenilikçi Ek Özellikler',
    description:
      'Canlı arama, Sahip Olduklarım / Kaydedilenler kütüphanesi, kişisel üretici profili & grafikleri, otomatik uzantı/boyut algılayan dosya yükleyici ve animasyonlu bildirimler.',
    icon: 'solar:magic-stick-3-bold-duotone',
    primaryLink: { label: 'Profilim & İstatistiklerim', href: '/profile' },
    secondaryLink: { label: 'Sahip Olduklarım', href: '/my-assets' },
  },
];

function readChecked(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function ProjectTestView() {
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => readChecked());

  const completedCount = REQUIREMENTS.filter((item) => checkedMap[item.id]).length;
  const progress = Math.round((completedCount / REQUIREMENTS.length) * 100);

  const handleToggle = (id: string) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        return next;
      }
      return next;
    });
  };

  const handleReset = () => {
    setCheckedMap({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      return;
    }
    toast.info('Test işaretleri sıfırlandı.');
  };

  return (
    <DashboardContent maxWidth="xl">
      <Card sx={{ p: { xs: 3, md: 4 }, mb: 4 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          alignItems={{ xs: 'flex-start', md: 'center' }}
          justifyContent="space-between"
          spacing={2}
          sx={{ mb: 2.5 }}
        >
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
              <Typography variant="h4">Proje Testi & İster Rehberi</Typography>
              <Label color={completedCount === REQUIREMENTS.length ? 'success' : 'primary'} variant="soft">
                {completedCount} / {REQUIREMENTS.length} Test Edildi
              </Label>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              Sunum sırasında tüm proje isterlerini sırayla doğrulamak için ilgili sayfalara tek
              tıkla geçiş yapabilir ve test ettiklerinizi işaretleyebilirsiniz.
            </Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <Button
              size="small"
              variant="outlined"
              color="inherit"
              onClick={handleReset}
              disabled={completedCount === 0}
            >
              İşaretleri Sıfırla
            </Button>
          </Stack>
        </Stack>

        <Stack spacing={0.75}>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="caption" color="text.secondary">
              Tamamlanma Oranı
            </Typography>
            <Typography variant="caption" fontWeight={700} color="primary.main">
              %{progress}
            </Typography>
          </Stack>
          <LinearProgress
            variant="determinate"
            value={progress}
            color={progress === 100 ? 'success' : 'primary'}
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Stack>
      </Card>

      <Grid container spacing={3}>
        {REQUIREMENTS.map((req) => {
          const isChecked = Boolean(checkedMap[req.id]);

          return (
            <Grid key={req.id} size={{ xs: 12, md: 6 }}>
              <Card
                sx={(theme) => ({
                  p: 3,
                  height: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  border: `1px solid ${
                    isChecked ? theme.vars.palette.success.main : theme.vars.palette.divider
                  }`,
                  transition: 'border-color 0.2s',
                })}
              >
                <Stack
                  direction="row"
                  alignItems="flex-start"
                  justifyContent="space-between"
                  spacing={1.5}
                  sx={{ mb: 1.5 }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Box
                      sx={(theme) => ({
                        width: 40,
                        height: 40,
                        borderRadius: 1.25,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        color: isChecked ? 'success.main' : 'primary.main',
                        bgcolor: isChecked
                          ? theme.vars.palette.success.lighter
                          : theme.vars.palette.primary.lighter,
                      })}
                    >
                      <Iconify icon={req.icon} width={22} />
                    </Box>

                    <Box>
                      <Label color={isChecked ? 'success' : 'default'} variant="soft" sx={{ mb: 0.5 }}>
                        İster #{req.order}
                      </Label>
                      <Typography variant="subtitle1">{req.title}</Typography>
                    </Box>
                  </Stack>

                  <FormControlLabel
                    control={
                      <Checkbox
                        color="success"
                        checked={isChecked}
                        onChange={() => handleToggle(req.id)}
                      />
                    }
                    label={<Typography variant="caption">Test Edildi</Typography>}
                    sx={{ mr: 0, flexShrink: 0 }}
                  />
                </Stack>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5, flexGrow: 1 }}>
                  {req.description}
                </Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  <Button
                    component={RouterLink}
                    href={req.primaryLink.href}
                    size="small"
                    variant="contained"
                    endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={15} />}
                  >
                    {req.primaryLink.label}
                  </Button>

                  {req.secondaryLink && (
                    <Button
                      component={RouterLink}
                      href={req.secondaryLink.href}
                      size="small"
                      variant="outlined"
                      color="inherit"
                    >
                      {req.secondaryLink.label}
                    </Button>
                  )}
                </Stack>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </DashboardContent>
  );
}
