import type { AssetItem, AnnouncementItem } from 'src/types';

import { useState, useEffect } from 'react';

import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { DashboardContent } from 'src/layouts/dashboard';
import { assetService, announcementService } from 'src/services';

import { HomeAssetSlider } from '../home-asset-slider';
import { HomeAnnouncements } from '../home-announcements';
import { HomeCategoryHighlights } from '../home-category-highlights';

export function HomeView() {
  const [featuredAssets, setFeaturedAssets] = useState<AssetItem[]>([]);
  const [allAssets, setAllAssets] = useState<AssetItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);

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

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={0.75} sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography variant="h4">ForgePixel Dijital Asset Ekosistemi</Typography>
        <Typography variant="body2" color="text.secondary">
          Oyun geliştirme projeleriniz için optimize edilmiş 3D modeller, arayüz kitleri, ses
          arşivleri ve görsel efekt paketleri.
        </Typography>
      </Stack>

      <Stack spacing={4}>
        <HomeAssetSlider assets={featuredAssets} />

        <HomeCategoryHighlights assets={allAssets} />

        <HomeAnnouncements announcements={announcements} />
      </Stack>
    </DashboardContent>
  );
}
