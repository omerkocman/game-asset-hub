import type { AssetItem } from 'src/types';

import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { RouterLink } from 'src/routes/components';

import { toast } from 'src/utils/toast';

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
  const [savedToLibrary, setSavedToLibrary] = useState(false);
  const [owned, setOwned] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [purchasedBanner, setPurchasedBanner] = useState(false);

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
        if (found) {
          setOwned(found.price === 0 || assetService.getOwnedIds().includes(found.id));
          setSavedToLibrary(assetService.getSavedIds().includes(found.id));
        }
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
  const currentImageIndex = Math.max(0, gallery.indexOf(selectedImage || gallery[0]));
  const priceText =
    asset.price === 0 ? 'Ücretsiz (0 TL)' : `${asset.price.toLocaleString('tr-TR')} TL`;

  const handlePrevImage = () => {
    const prevIdx = (currentImageIndex - 1 + gallery.length) % gallery.length;
    setSelectedImage(gallery[prevIdx]);
  };

  const handleNextImage = () => {
    const nextIdx = (currentImageIndex + 1) % gallery.length;
    setSelectedImage(gallery[nextIdx]);
  };

  const handleConfirmPurchase = async () => {
    await assetService.markPurchased(asset.id);
    setOwned(true);
    setCheckoutOpen(false);
    setPurchasedBanner(true);
    toast.success(`${asset.title} satın alındı ve Sahip Olduklarım listene eklendi.`);
  };

  const handleCancelPurchase = () => {
    setCheckoutOpen(false);
    toast.info('Satın alma işlemi iptal edildi.');
  };

  const handleDownload = async () => {
    await assetService.markOwned(asset.id);
    const updated = await assetService.incrementDownload(asset.id);
    if (updated) {
      setAsset(updated);
    }

    const manifest = [
      `ForgePixel Dijital Asset Paketi`,
      `Paket: ${asset.title}`,
      `Üretici: ${asset.authorName}`,
      `Lisans: ${asset.licenseType}`,
      `Ücret: ${priceText}`,
      `Formatlar: ${asset.fileFormats.join(', ')}`,
      `Boyut: ${asset.fileSizeMb} MB`,
    ].join('\n');

    const blob = new Blob([manifest], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${asset.slug}-paket-bilgisi.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    toast.success(`${asset.title} indiriliyor...`);
  };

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
          <Card sx={{ position: 'relative', overflow: 'hidden', mb: 2 }}>
            <Box
              component="img"
              src={selectedImage || asset.thumbnailUrl}
              alt={asset.title}
              sx={{ width: 1, height: { xs: 280, md: 420 }, objectFit: 'cover', display: 'block' }}
            />

            {gallery.length > 1 && (
              <>
                <IconButton
                  aria-label="Önceki fotoğraf"
                  onClick={handlePrevImage}
                  sx={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'common.white',
                    bgcolor: 'rgba(20, 26, 33, 0.68)',
                    backdropFilter: 'blur(4px)',
                    '&:hover': { bgcolor: 'rgba(20, 26, 33, 0.88)' },
                  }}
                >
                  <Iconify
                    icon="eva:arrow-ios-forward-fill"
                    width={20}
                    sx={{ transform: 'rotate(180deg)' }}
                  />
                </IconButton>

                <IconButton
                  aria-label="Sonraki fotoğraf"
                  onClick={handleNextImage}
                  sx={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'common.white',
                    bgcolor: 'rgba(20, 26, 33, 0.68)',
                    backdropFilter: 'blur(4px)',
                    '&:hover': { bgcolor: 'rgba(20, 26, 33, 0.88)' },
                  }}
                >
                  <Iconify icon="eva:arrow-ios-forward-fill" width={20} />
                </IconButton>

                <Box
                  sx={{
                    position: 'absolute',
                    right: 14,
                    bottom: 14,
                    px: 1.25,
                    py: 0.4,
                    borderRadius: 1,
                    color: 'common.white',
                    typography: 'caption',
                    fontWeight: 700,
                    bgcolor: 'rgba(20, 26, 33, 0.72)',
                    backdropFilter: 'blur(4px)',
                  }}
                >
                  {currentImageIndex + 1} / {gallery.length}
                </Box>
              </>
            )}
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
          <Card sx={{ p: 3, position: { lg: 'sticky' }, top: { lg: 128 } }}>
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
                <Typography variant="h4" sx={{ mb: 1.25 }}>
                  {asset.title}
                </Typography>
                <Stack
                  component={RouterLink}
                  href={`/creators/${asset.authorSlug}`}
                  direction="row"
                  spacing={1.25}
                  alignItems="center"
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    width: 'fit-content',
                    '&:hover .creator-name': { color: 'primary.main', textDecoration: 'underline' },
                  }}
                >
                  <Avatar
                    src={asset.authorAvatarUrl}
                    alt={asset.authorName}
                    sx={{ width: 32, height: 32 }}
                  >
                    {asset.authorName.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography
                      className="creator-name"
                      variant="body2"
                      color="text.primary"
                      fontWeight={600}
                    >
                      {asset.authorName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block">
                      Üreticinin diğer projelerini gör
                    </Typography>
                  </Box>
                </Stack>
              </Box>

              <Stack direction="row" alignItems="center" spacing={1.5}>
                <Typography variant="h3" color="primary.main">
                  {priceText}
                </Typography>
                {owned && asset.price > 0 && (
                  <Label
                    color="success"
                    variant="filled"
                    startIcon={<Iconify icon="solar:check-circle-bold" width={14} />}
                  >
                    Sahipsiniz
                  </Label>
                )}
              </Stack>

              <Stack spacing={1.25}>
                {owned ? (
                  <Button
                    fullWidth
                    size="large"
                    variant="contained"
                    color="success"
                    startIcon={<Iconify icon="solar:download-minimalistic-bold" width={20} />}
                    onClick={handleDownload}
                  >
                    {asset.price === 0
                      ? `Ücretsiz İndir (${asset.fileSizeMb} MB)`
                      : `Paketi İndir (${asset.fileSizeMb} MB)`}
                  </Button>
                ) : (
                  <Button
                    fullWidth
                    size="large"
                    variant="contained"
                    startIcon={<Iconify icon="solar:cart-3-bold" width={20} />}
                    onClick={() => setCheckoutOpen(true)}
                  >
                    Satın Al ({priceText})
                  </Button>
                )}

                <Button
                  fullWidth
                  size="medium"
                  variant="outlined"
                  color={savedToLibrary ? 'warning' : 'inherit'}
                  startIcon={
                    <Iconify
                      icon={savedToLibrary ? 'solar:check-circle-bold' : 'solar:star-bold'}
                      width={18}
                    />
                  }
                  onClick={() => {
                    const result = assetService.toggleSaved(asset.id);
                    setSavedToLibrary(result.saved);
                    if (result.saved) {
                      toast.success('Paket kaydedilenlere eklendi.');
                    } else {
                      toast.info('Paket kaydedilenlerden çıkarıldı.');
                    }
                  }}
                >
                  {savedToLibrary ? 'Kaydedildi' : 'Kaydet'}
                </Button>
              </Stack>

              {purchasedBanner && (
                <Alert severity="success" onClose={() => setPurchasedBanner(false)}>
                  Lisansınız tanımlandı! Artık paketi sınırsız olarak indirebilirsiniz.
                </Alert>
              )}

              {downloaded && (
                <Alert severity="info" onClose={() => setDownloaded(false)}>
                  Paket indirme başlatıldı ve indirme sayacı güncellendi.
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

      <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Sipariş ve Lisans Onayı</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box
                component="img"
                src={asset.thumbnailUrl}
                alt={asset.title}
                sx={{ width: 72, height: 54, borderRadius: 1, objectFit: 'cover' }}
              />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="subtitle2" noWrap>
                  {asset.title}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {asset.authorName} • {asset.licenseType} Lisans
                </Typography>
              </Box>
            </Stack>

            <Divider />

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary">
                Toplam Tutar
              </Typography>
              <Typography variant="h6" color="primary.main">
                {priceText}
              </Typography>
            </Stack>

            <Alert severity="info">
              Onayladığınızda paket Sahip Olduklarım listenizde anında indirmeye açılır.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={handleCancelPurchase}>
            Vazgeç
          </Button>
          <Button
            variant="contained"
            startIcon={<Iconify icon="solar:check-circle-bold" width={18} />}
            onClick={handleConfirmPurchase}
          >
            Ödemeyi Onayla
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardContent>
  );
}
