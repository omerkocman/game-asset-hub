import type { AssetItem } from 'src/types';

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

import { RouterLink } from 'src/routes/components';

import { assetService } from 'src/services';
import { ASSET_CATEGORY_LABELS } from 'src/data';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

export function AssetDetailView() {
  const { slug } = useParams<{ slug: string }>();

  const [asset, setAsset] = useState<AssetItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const [addedToLibrary, setAddedToLibrary] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadAsset() {
      if (!slug) {
        setLoading(false);
        return;
      }
      const found = await assetService.getBySlug(slug);
      if (active) {
        setAsset(found ?? null);
        setSelectedImage(found?.galleryUrls[0] || found?.thumbnailUrl || '');
        setLoading(false);
      }
    }

    loadAsset();

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <DashboardContent maxWidth="xl">
        <Typography variant="body1">Yükleniyor...</Typography>
      </DashboardContent>
    );
  }

  if (!asset) {
    return (
      <DashboardContent maxWidth="xl">
        <Card sx={{ p: 5, textAlign: 'center' }}>
          <Typography variant="h5" sx={{ mb: 1.5 }}>
            Paket bulunamadı
          </Typography>
          <Button component={RouterLink} href="/assets" variant="contained">
            Kütüphaneye Dön
          </Button>
        </Card>
      </DashboardContent>
    );
  }

  const gallery = asset.galleryUrls.length ? asset.galleryUrls : [asset.thumbnailUrl];
  const priceText = asset.price === 0 ? 'Ücretsiz' : `${asset.price.toLocaleString('tr-TR')} TL`;

  return (
    <DashboardContent maxWidth="xl">
      <Stack direction="row" spacing={1.5} sx={{ mb: 3 }}>
        <Button
          component={RouterLink}
          href={`/assets/${asset.category}`}
          color="inherit"
          size="small"
          startIcon={
            <Iconify
              icon="eva:arrow-ios-forward-fill"
              width={16}
              sx={{ transform: 'rotate(180deg)' }}
            />
          }
        >
          {ASSET_CATEGORY_LABELS[asset.category]}
        </Button>
      </Stack>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ overflow: 'hidden', mb: 2 }}>
            <Box
              component="img"
              src={selectedImage || asset.thumbnailUrl}
              alt={asset.title}
              sx={{ width: 1, height: { xs: 280, md: 420 }, objectFit: 'cover', display: 'block' }}
            />
          </Card>

          {gallery.length > 1 && (
            <Stack direction="row" spacing={1.5} sx={{ overflowX: 'auto', pb: 1 }}>
              {gallery.map((imgUrl, index) => {
                const isSelected = imgUrl === selectedImage;
                return (
                  <Box
                    key={`${imgUrl}-${index}`}
                    component="img"
                    src={imgUrl}
                    alt={`${asset.title} önizleme ${index + 1}`}
                    onClick={() => setSelectedImage(imgUrl)}
                    sx={(theme) => ({
                      width: 96,
                      height: 68,
                      flexShrink: 0,
                      borderRadius: 1,
                      objectFit: 'cover',
                      cursor: 'pointer',
                      border: isSelected
                        ? `2px solid ${theme.vars.palette.primary.main}`
                        : `1px solid ${theme.vars.palette.divider}`,
                      opacity: isSelected ? 1 : 0.72,
                    })}
                  />
                );
              })}
            </Stack>
          )}

          <Card sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" sx={{ mb: 1.5 }}>
              Paket Açıklaması
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              {asset.description}
            </Typography>

            <Typography variant="h6" sx={{ mb: 1.5 }}>
              Öne Çıkan Özellikler
            </Typography>
            <Stack spacing={1.25}>
              {asset.features.map((feature) => (
                <Stack key={feature} direction="row" spacing={1.25} alignItems="center">
                  <Iconify
                    icon="solar:check-circle-bold"
                    width={20}
                    sx={{ color: 'success.main', flexShrink: 0 }}
                  />
                  <Typography variant="body2">{feature}</Typography>
                </Stack>
              ))}
            </Stack>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ p: 3, position: { lg: 'sticky' }, top: { lg: 88 } }}>
            <Stack spacing={2.5}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Label color="info" variant="soft">
                  {ASSET_CATEGORY_LABELS[asset.category]}
                </Label>
                <Label
                  color="success"
                  variant="soft"
                  startIcon={<Iconify icon="solar:shield-check-bold" width={14} />}
                >
                  {asset.licenseType} Lisans
                </Label>
              </Stack>

              <Box>
                <Typography variant="h4" sx={{ mb: 0.75 }}>
                  {asset.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Geliştirici: {asset.authorName}
                </Typography>
              </Box>

              <Typography variant="h3" color="primary.main">
                {priceText}
              </Typography>

              <Button
                fullWidth
                size="large"
                variant="contained"
                startIcon={<Iconify icon="solar:cart-3-bold" width={20} />}
                onClick={() => setAddedToLibrary(true)}
              >
                {asset.price === 0 ? 'Kütüphaneme Ekle (Ücretsiz)' : 'Paketi Satın Al'}
              </Button>

              {addedToLibrary && (
                <Alert severity="success" onClose={() => setAddedToLibrary(false)}>
                  Paket talebiniz kaydedildi. İndirme bağlantısı hesap kütüphanenize eklendi.
                </Alert>
              )}

              <Divider />

              <Stack spacing={1.5}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Dosya Boyutu
                  </Typography>
                  <Typography variant="subtitle2">{asset.fileSizeMb} MB</Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Toplam İndirme
                  </Typography>
                  <Typography variant="subtitle2">
                    {asset.downloadCount.toLocaleString('tr-TR')}
                  </Typography>
                </Stack>

                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    Lisans Tipi
                  </Typography>
                  <Typography variant="subtitle2">{asset.licenseType}</Typography>
                </Stack>
              </Stack>

              <Divider />

              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Desteklenen Oyun Motorları
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {asset.engineCompatibility.map((engine) => (
                    <Chip
                      key={engine}
                      label={engine}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  ))}
                </Stack>
              </Box>

              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>
                  Dosya Formatları
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {asset.fileFormats.map((format) => (
                    <Chip key={format} label={format} size="small" />
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
