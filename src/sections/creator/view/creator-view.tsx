import type { AssetItem } from 'src/types';

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { assetService } from 'src/services';
import { DashboardContent } from 'src/layouts/dashboard';
import { getSubCategoryLabel, ASSET_CATEGORY_LABELS } from 'src/data';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export function CreatorView() {
  const router = useRouter();
  const { slug } = useParams<{ slug: string }>();

  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadCreatorAssets() {
      if (!slug) {
        setLoading(false);
        return;
      }
      const list = await assetService.getByAuthorSlug(slug);
      if (active) {
        setAssets(list);
        setLoading(false);
      }
    }

    loadCreatorAssets();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <DashboardContent maxWidth="xl">
        <Typography variant="body1">Üretici profili yükleniyor...</Typography>
      </DashboardContent>
    );
  }

  if (assets.length === 0) {
    return (
      <DashboardContent maxWidth="xl">
        <Card sx={{ p: 5, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 1.5 }}>
            Üretici bulunamadı
          </Typography>
          <Button component={RouterLink} href="/assets" variant="contained">
            Tüm Assetlere Dön
          </Button>
        </Card>
      </DashboardContent>
    );
  }

  const creator = assets[0];
  const totalDownloads = assets.reduce((sum, item) => sum + item.downloadCount, 0);
  const creatorSpecialties = Array.from(
    new Set(
      assets.flatMap((item) => [
        ASSET_CATEGORY_LABELS[item.category],
        getSubCategoryLabel(item.category, item.subCategory),
      ])
    )
  ).filter(Boolean);

  return (
    <DashboardContent maxWidth="xl">
      <Button
        component={RouterLink}
        href="/assets"
        color="inherit"
        size="small"
        sx={{ mb: 3 }}
        startIcon={
          <Iconify
            icon="eva:arrow-ios-forward-fill"
            width={16}
            sx={{ transform: 'rotate(180deg)' }}
          />
        }
      >
        Asset Kütüphanesine Dön
      </Button>

      <Card sx={{ p: { xs: 3, md: 4 }, mb: 4 }}>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={3}
          alignItems={{ xs: 'flex-start', md: 'center' }}
          justifyContent="space-between"
        >
          <Stack direction="row" spacing={2.5} alignItems="center">
            <Avatar
              src={creator.authorAvatarUrl}
              alt={creator.authorName}
              sx={{
                width: 84,
                height: 84,
                border: (theme) => `3px solid ${theme.vars.palette.primary.main}`,
              }}
            >
              {creator.authorName.charAt(0)}
            </Avatar>

            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                <Typography variant="h4">{creator.authorName}</Typography>
                <Label
                  color="success"
                  variant="soft"
                  startIcon={<Iconify icon="solar:shield-check-bold" width={14} />}
                >
                  Onaylı Üretici
                </Label>
              </Stack>

              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                Oyun motorları için optimize edilmiş dijital varlık paketleri ve teknik kaynaklar.
              </Typography>

              <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                {creatorSpecialties.map((tag) => (
                  <Label key={tag} color="primary" variant="soft">
                    {tag}
                  </Label>
                ))}
              </Stack>
            </Box>
          </Stack>

          <Stack direction="row" spacing={3}>
            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="primary.main">
                {assets.length}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Yayınlanan Paket
              </Typography>
            </Box>

            <Box sx={{ textAlign: 'center' }}>
              <Typography variant="h4" color="primary.main">
                {totalDownloads.toLocaleString('tr-TR')}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Toplam İndirme
              </Typography>
            </Box>
          </Stack>
        </Stack>
      </Card>

      <Typography variant="h5" sx={{ mb: 2.5 }}>
        {creator.authorName} Tarafından Paylaşılan Projeler ({assets.length})
      </Typography>

      <Grid container spacing={3}>
        {assets.map((asset) => (
          <Grid key={asset.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card
              onClick={() => router.push(`/assets/detail/${asset.slug}`)}
              sx={{
                height: 1,
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                overflow: 'hidden',
                transition: 'transform 0.2s ease',
                '&:hover': { transform: 'translateY(-4px)' },
              }}
            >
              <Box sx={{ position: 'relative' }}>
                <Box
                  component="img"
                  src={asset.thumbnailUrl}
                  alt={asset.title}
                  sx={{ width: 1, height: 195, objectFit: 'cover', display: 'block' }}
                />
                <Label
                  variant="filled"
                  sx={{
                    position: 'absolute',
                    top: 12,
                    left: 12,
                    color: 'common.white',
                    bgcolor: 'rgba(20, 26, 33, 0.82)',
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  {ASSET_CATEGORY_LABELS[asset.category]} •{' '}
                  {getSubCategoryLabel(asset.category, asset.subCategory)}
                </Label>
              </Box>

              <Stack spacing={1.25} sx={{ p: 2.25, flexGrow: 1 }}>
                <Typography variant="subtitle1">{asset.title}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                  {asset.shortDescription}
                </Typography>

                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                  {asset.fileFormats.map((fmt) => (
                    <Chip key={fmt} label={fmt} size="small" variant="outlined" />
                  ))}
                </Stack>

                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  sx={{ pt: 1 }}
                >
                  <Typography variant="subtitle2" color="primary.main">
                    {asset.price === 0 ? 'Ücretsiz' : `${asset.price.toLocaleString('tr-TR')} TL`} (
                    {asset.fileSizeMb} MB)
                  </Typography>
                  <Stack direction="row" spacing={0.5} alignItems="center" color="text.secondary">
                    <Iconify icon="solar:download-minimalistic-bold" width={15} />
                    <Typography variant="caption">
                      {asset.downloadCount.toLocaleString('tr-TR')}
                    </Typography>
                  </Stack>
                </Stack>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>
    </DashboardContent>
  );
}
