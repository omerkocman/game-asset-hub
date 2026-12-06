import type { AssetItem } from 'src/types';

import { useMemo, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { toast } from 'src/utils/toast';

import { assetService } from 'src/services';
import { ASSET_CATEGORY_LABELS } from 'src/data';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

type LibraryViewProps = {
  mode: 'owned' | 'saved';
};

export function LibraryView({ mode }: LibraryViewProps) {
  const router = useRouter();
  const [allAssets, setAllAssets] = useState<AssetItem[]>([]);
  const [ownedIds, setOwnedIds] = useState<string[]>(() => assetService.getOwnedIds());
  const [savedIds, setSavedIds] = useState<string[]>(() => assetService.getSavedIds());

  useEffect(() => {
    let active = true;

    async function load() {
      const items = await assetService.getAll();
      if (active) {
        setAllAssets(items);
      }
    }

    load();

    const unsubscribe = assetService.subscribeLibrary(() => {
      setOwnedIds(assetService.getOwnedIds());
      setSavedIds(assetService.getSavedIds());
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const ownedAssets = useMemo(
    () => allAssets.filter((item) => ownedIds.includes(item.id)),
    [allAssets, ownedIds]
  );

  const savedAssets = useMemo(
    () => allAssets.filter((item) => savedIds.includes(item.id)),
    [allAssets, savedIds]
  );

  const currentList = mode === 'owned' ? ownedAssets : savedAssets;

  const handleToggleSave = (id: string) => {
    const result = assetService.toggleSaved(id);
    if (result.saved) {
      toast.success('Paket kaydedilenlere eklendi.');
    } else {
      toast.info('Paket kaydedilenlerden çıkarıldı.');
    }
  };

  const handleDownload = async (asset: AssetItem) => {
    await assetService.incrementDownload(asset.id);
    const manifest = [
      `ForgePixel Dijital Asset Paketi`,
      `Paket: ${asset.title}`,
      `Üretici: ${asset.authorName}`,
      `Lisans: ${asset.licenseType}`,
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
    toast.success(`${asset.title} indiriliyor...`);
  };

  return (
    <DashboardContent maxWidth="xl">
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h4">
            {mode === 'owned' ? 'Sahip Olduklarım' : 'Kaydedilenler'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {mode === 'owned'
              ? 'Satın aldığınız ve indirdiğiniz tüm paketler.'
              : 'Daha sonra incelemek için kaydettiğiniz paketler.'}
          </Typography>
        </Box>

        <Button
          component={RouterLink}
          href="/assets"
          variant="outlined"
          color="inherit"
          startIcon={<Iconify icon="solar:gamepad-bold-duotone" width={18} />}
        >
          Kütüphaneyi Keşfet
        </Button>
      </Stack>

      <Card sx={{ mb: 3, px: 2 }}>
        <Tabs
          value={mode}
          onChange={(_, nextMode: 'owned' | 'saved') => {
            router.push(nextMode === 'owned' ? '/my-assets' : '/saved-assets');
          }}
        >
          <Tab
            value="owned"
            icon={<Iconify icon="solar:box-bold-duotone" width={18} />}
            iconPosition="start"
            label={`Sahip Olduklarım (${ownedAssets.length})`}
          />
          <Tab
            value="saved"
            icon={<Iconify icon="solar:star-bold" width={18} />}
            iconPosition="start"
            label={`Kaydedilenler (${savedAssets.length})`}
          />
        </Tabs>
      </Card>

      {currentList.length === 0 ? (
        <Card
          sx={{
            p: 6,
            textAlign: 'center',
            border: (theme) => `1px dashed ${theme.vars.palette.divider}`,
          }}
        >
          <Stack spacing={1.5} alignItems="center">
            <Iconify
              icon={mode === 'owned' ? 'solar:box-bold-duotone' : 'solar:star-bold'}
              width={48}
              sx={{ color: 'text.disabled' }}
            />
            <Typography variant="h6">
              {mode === 'owned'
                ? 'Henüz sahip olduğunuz bir paket bulunmuyor.'
                : 'Henüz kaydettiğiniz bir paket bulunmuyor.'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 460 }}>
              {mode === 'owned'
                ? 'Ücretsiz bir paketi indirdiğinizde veya ücretli bir paketi satın aldığınızda burada listelenir.'
                : 'Beğendiğiniz paketleri Kaydet butonuna tıklayarak buraya ekleyebilirsiniz.'}
            </Typography>
            <Button component={RouterLink} href="/assets" variant="contained" sx={{ mt: 1 }}>
              Assetleri Keşfet
            </Button>
          </Stack>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {currentList.map((asset) => {
            const isOwned = ownedIds.includes(asset.id);
            const isSaved = savedIds.includes(asset.id);
            const priceText =
              asset.price === 0 ? 'Ücretsiz' : `${asset.price.toLocaleString('tr-TR')} TL`;

            return (
              <Grid key={asset.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  sx={{
                    height: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                  }}
                >
                  <Box
                    onClick={() => router.push(`/assets/detail/${asset.slug}`)}
                    sx={{ position: 'relative', cursor: 'pointer' }}
                  >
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
                      {ASSET_CATEGORY_LABELS[asset.category]}
                    </Label>

                    {isOwned && (
                      <Label
                        color="success"
                        variant="filled"
                        startIcon={<Iconify icon="solar:check-circle-bold" width={13} />}
                        sx={{ position: 'absolute', top: 12, right: 12 }}
                      >
                        Sahipsiniz
                      </Label>
                    )}
                  </Box>

                  <Stack spacing={1.25} sx={{ p: 2.5, flexGrow: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar
                        src={asset.authorAvatarUrl}
                        alt={asset.authorName}
                        sx={{ width: 22, height: 22 }}
                      >
                        {asset.authorName.charAt(0)}
                      </Avatar>
                      <Link
                        component={RouterLink}
                        href={`/creators/${asset.authorSlug}`}
                        underline="hover"
                        variant="caption"
                        color="text.secondary"
                        fontWeight={600}
                      >
                        {asset.authorName}
                      </Link>
                    </Stack>

                    <Typography
                      variant="subtitle1"
                      onClick={() => router.push(`/assets/detail/${asset.slug}`)}
                      sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' } }}
                    >
                      {asset.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                      {asset.shortDescription}
                    </Typography>

                    <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                      {asset.fileFormats.slice(0, 4).map((fmt) => (
                        <Chip key={fmt} label={fmt} size="small" variant="outlined" />
                      ))}
                    </Stack>

                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      spacing={1}
                      sx={{ pt: 1 }}
                    >
                      <Typography variant="subtitle1" color="primary.main" fontWeight={700}>
                        {priceText}
                      </Typography>

                      <Stack direction="row" spacing={1} alignItems="center">
                        <Tooltip title={isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}>
                          <IconButton
                            size="small"
                            color={isSaved ? 'warning' : 'default'}
                            onClick={() => handleToggleSave(asset.id)}
                          >
                            <Iconify icon="solar:star-bold" width={18} />
                          </IconButton>
                        </Tooltip>

                        {mode === 'owned' ? (
                          <Button
                            size="small"
                            variant="contained"
                            color="success"
                            startIcon={<Iconify icon="solar:download-minimalistic-bold" width={15} />}
                            onClick={() => handleDownload(asset)}
                          >
                            İndir
                          </Button>
                        ) : (
                          <Button
                            component={RouterLink}
                            href={`/assets/detail/${asset.slug}`}
                            size="small"
                            variant="contained"
                          >
                            İncele
                          </Button>
                        )}
                      </Stack>
                    </Stack>
                  </Stack>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </DashboardContent>
  );
}
