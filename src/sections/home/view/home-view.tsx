import type { AssetItem, AnnouncementItem } from 'src/types';

import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';

import { assetService, announcementService } from 'src/services';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

import { HomeAssetSlider } from '../home-asset-slider';
import { HomeStatsBanner } from '../home-stats-banner';
import { HomeAnnouncements } from '../home-announcements';
import { HomeAssetShowcase } from '../home-asset-showcase';
import { HomeCategoryHighlights } from '../home-category-highlights';

export function HomeView() {
  const router = useRouter();
  const { hash } = useLocation();
  const [featuredAssets, setFeaturedAssets] = useState<AssetItem[]>([]);
  const [allAssets, setAllAssets] = useState<AssetItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);

  useEffect(() => {
    if (hash !== '#duyurular') return undefined;
    const timer = window.setTimeout(() => {
      const el = document.getElementById('duyurular');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [hash, announcements.length]);

  useEffect(() => {
    let active = true;

    async function loadHomeData() {
      const [featured, assets, latestAnnouncements] = await Promise.all([
        assetService.getFeatured(),
        assetService.getAll(),
        announcementService.getLatest(5),
      ]);

      if (!active) return;
      setFeaturedAssets(featured);
      setAllAssets(assets);
      setAnnouncements(latestAnnouncements);
    }

    loadHomeData();

    return () => {
      active = false;
    };
  }, []);

  const sliderAssets = featuredAssets.length > 0 ? featuredAssets : allAssets.slice(0, 3);
  const spotlightSelected = allAssets.filter((item) => item.spotlight).slice(0, 2);
  const sideCards =
    spotlightSelected.length > 0
      ? spotlightSelected
      : allAssets.filter((item) => !item.featured).slice(0, 2);

  return (
    <Container maxWidth="xl">
      <Stack spacing={5}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <HomeAssetSlider assets={sliderAssets} />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <Stack spacing={3} sx={{ height: 1 }}>
              {sideCards.length === 0 ? (
                <Card
                  sx={{
                    flex: 1,
                    minHeight: 200,
                    p: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    bgcolor: 'background.neutral',
                    border: (theme) => `1px dashed ${theme.vars.palette.divider}`,
                  }}
                >
                  <Stack spacing={1} alignItems="center">
                    <Iconify icon="solar:star-bold" width={32} sx={{ color: 'text.disabled' }} />
                    <Typography variant="subtitle2">Yan Vitrin Kartı Seçilmedi</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Yönetim panelindeki Vitrin anahtarıyla buradaki 2 öne çıkan kartı
                      belirleyebilirsiniz.
                    </Typography>
                  </Stack>
                </Card>
              ) : (
                sideCards.map((asset, index) => {
                const isFree = asset.price === 0;
                const priceText = isFree
                  ? 'Ücretsiz'
                  : `${asset.price.toLocaleString('tr-TR')} TL`;

                return (
                  <Card
                    key={asset.id}
                    onClick={() => router.push(`/assets/detail/${asset.slug}`)}
                    sx={{
                      flex: 1,
                      minHeight: 196,
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      cursor: 'pointer',
                      '&:hover .spotlight-img': { transform: 'scale(1.05)' },
                    }}
                  >
                    <Box
                      className="spotlight-img"
                      component="img"
                      src={asset.thumbnailUrl}
                      alt={asset.title}
                      sx={{
                        inset: 0,
                        width: 1,
                        height: 1,
                        objectFit: 'cover',
                        position: 'absolute',
                        transition: 'transform 0.35s ease',
                      }}
                    />
                    <Box
                      sx={(theme) => ({
                        inset: 0,
                        position: 'absolute',
                        background: `linear-gradient(to top, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.92)} 10%, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.3)} 100%)`,
                      })}
                    />

                    <Stack
                      spacing={1}
                      sx={{ zIndex: 2, position: 'relative', p: 2.5, color: 'common.white' }}
                    >
                      <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Label
                          color={isFree ? 'success' : 'secondary'}
                          variant="filled"
                          startIcon={
                            <Iconify
                              icon={isFree ? 'solar:star-bold' : 'solar:bolt-bold'}
                              width={13}
                            />
                          }
                        >
                          {isFree
                            ? 'Ayın Ücretsiz Paketi'
                            : index === 0
                              ? 'Editörün Seçimi'
                              : 'Öne Çıkan Fırsat'}
                        </Label>

                        <Typography variant="subtitle2" sx={{ color: 'primary.light' }}>
                          {priceText}
                        </Typography>
                      </Stack>

                      <Typography variant="h6" sx={{ color: 'common.white', lineHeight: 1.3 }}>
                        {asset.title}
                      </Typography>
                    </Stack>
                  </Card>
                );
              }))}
            </Stack>
          </Grid>
        </Grid>

        <HomeCategoryHighlights assets={allAssets} />

        <HomeAssetShowcase assets={allAssets} />

        <Box id="duyurular" sx={{ scrollMarginTop: 140 }}>
          <HomeAnnouncements announcements={announcements} />
        </Box>

        <HomeStatsBanner />
      </Stack>
    </Container>
  );
}
