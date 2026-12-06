import type { IconifyName } from 'src/components/iconify';
import type { AssetItem, AssetCategory } from 'src/types';

import { useMemo, useState } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { ASSET_CATEGORY_LABELS } from 'src/data';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';

type Props = {
  assets: AssetItem[];
};

type FilterKey = 'all' | AssetCategory | 'free';

const FILTERS: { key: FilterKey; label: string; icon?: IconifyName }[] = [
  { key: 'all', label: 'Tümü' },
  { key: '3d-models', label: '3D', icon: 'solar:box-bold-duotone' },
  { key: '2d-ui', label: '2D', icon: 'solar:layers-bold-duotone' },
  { key: 'audio', label: 'Sounds', icon: 'solar:music-notes-bold-duotone' },
  { key: 'vfx-shaders', label: 'VFX', icon: 'solar:magic-stick-3-bold-duotone' },
  { key: 'free', label: 'Ücretsiz', icon: 'solar:star-bold' },
];

const CATEGORY_ICONS: Record<AssetCategory, IconifyName> = {
  '3d-models': 'solar:box-bold-duotone',
  '2d-ui': 'solar:layers-bold-duotone',
  audio: 'solar:music-notes-bold-duotone',
  'vfx-shaders': 'solar:magic-stick-3-bold-duotone',
};

export function HomeAssetShowcase({ assets }: Props) {
  const router = useRouter();
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleAssets = useMemo(() => {
    if (filter === 'all') return assets.slice(0, 6);
    if (filter === 'free') return assets.filter((item) => item.price === 0);
    return assets.filter((item) => item.category === filter);
  }, [assets, filter]);

  return (
    <Box>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        justifyContent="space-between"
        spacing={2}
        sx={{ mb: 2.5 }}
      >
        <Box>
          <Typography variant="h4">Popüler & Yeni Assetler</Typography>
          <Typography variant="body2" color="text.secondary">
            Geliştiriciler tarafından en çok tercih edilen dijital varlık paketleri.
          </Typography>
        </Box>

        <Button
          component={RouterLink}
          href="/assets"
          variant="outlined"
          color="inherit"
          endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} />}
        >
          Tüm Kütüphaneyi Gör
        </Button>
      </Stack>

      <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 3 }}>
        {FILTERS.map((item) => (
          <Chip
            key={item.key}
            label={item.label}
            clickable
            icon={item.icon ? <Iconify icon={item.icon} width={16} /> : undefined}
            color={filter === item.key ? 'primary' : 'default'}
            variant={filter === item.key ? 'filled' : 'outlined'}
            onClick={() => setFilter(item.key)}
          />
        ))}
      </Stack>

      {visibleAssets.length === 0 ? (
        <Card
          sx={{
            p: 5,
            textAlign: 'center',
            bgcolor: 'background.neutral',
            border: (theme) => `1px dashed ${theme.vars.palette.divider}`,
          }}
        >
          <Stack spacing={1.5} alignItems="center">
            <Iconify icon="solar:box-bold-duotone" width={40} sx={{ color: 'text.disabled' }} />
            <Typography variant="subtitle1">
              Bu filtrede henüz yayınlanmış bir dijital asset bulunmuyor.
            </Typography>
            {filter !== 'all' && (
              <Button size="small" variant="outlined" onClick={() => setFilter('all')}>
                Tüm Paketleri Göster
              </Button>
            )}
          </Stack>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {visibleAssets.map((asset) => {
            const priceText =
              asset.price === 0 ? 'Ücretsiz' : `${asset.price.toLocaleString('tr-TR')} TL`;

            return (
              <Grid key={asset.id} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  onClick={() => router.push(`/assets/detail/${asset.slug}`)}
                  sx={{
                    height: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    transition: 'transform 0.22s ease, box-shadow 0.22s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      '& .asset-cover': { transform: 'scale(1.04)' },
                    },
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <Box sx={{ overflow: 'hidden' }}>
                      <Box
                        className="asset-cover"
                        component="img"
                        src={asset.thumbnailUrl}
                        alt={asset.title}
                        sx={{
                          width: 1,
                          height: 205,
                          objectFit: 'cover',
                          display: 'block',
                          transition: 'transform 0.35s ease',
                        }}
                      />
                    </Box>

                    <SvgColor
                      src="/assets/icons/shape-avatar.svg"
                      sx={{
                        left: 0,
                        width: 88,
                        zIndex: 9,
                        height: 36,
                        bottom: -16,
                        position: 'absolute',
                        color: 'background.paper',
                      }}
                    />

                    <Tooltip title={`${asset.authorName} profiline git`}>
                      <Avatar
                        alt={asset.authorName}
                        src={asset.authorAvatarUrl}
                        onClick={(event) => {
                          event.stopPropagation();
                          router.push(`/creators/${asset.authorSlug}`);
                        }}
                        sx={{
                          left: 24,
                          zIndex: 9,
                          width: 38,
                          height: 38,
                          bottom: -18,
                          position: 'absolute',
                          cursor: 'pointer',
                          border: (theme) => `2px solid ${theme.vars.palette.background.paper}`,
                        }}
                      >
                        {asset.authorName.charAt(0)}
                      </Avatar>
                    </Tooltip>

                    <Label
                      variant="filled"
                      startIcon={<Iconify icon={CATEGORY_ICONS[asset.category]} width={13} />}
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

                    {asset.price === 0 ? (
                      <Label
                        color="success"
                        variant="filled"
                        startIcon={<Iconify icon="solar:star-bold" width={13} />}
                        sx={{ position: 'absolute', top: 12, right: 12 }}
                      >
                        Ücretsiz
                      </Label>
                    ) : (
                      asset.featured && (
                        <Label
                          color="warning"
                          variant="filled"
                          startIcon={<Iconify icon="solar:bolt-bold" width={13} />}
                          sx={{ position: 'absolute', top: 12, right: 12 }}
                        >
                          Popüler
                        </Label>
                      )
                    )}
                  </Box>

                  <Stack spacing={1.25} sx={{ p: 2.5, pt: 3.5, flexGrow: 1 }}>
                    <Link
                      component="button"
                      type="button"
                      underline="hover"
                      variant="caption"
                      color="text.secondary"
                      fontWeight={600}
                      onClick={(event) => {
                        event.stopPropagation();
                        router.push(`/creators/${asset.authorSlug}`);
                      }}
                      sx={{ alignSelf: 'flex-start' }}
                    >
                      {asset.authorName}
                    </Link>

                    <Typography variant="subtitle1" sx={{ lineHeight: 1.35 }}>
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
                      sx={{ pt: 1.25 }}
                    >
                      <Typography variant="h6" color="primary.main">
                        {priceText}
                      </Typography>

                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Stack
                          direction="row"
                          spacing={0.5}
                          alignItems="center"
                          sx={{ color: 'text.secondary' }}
                        >
                          <Iconify icon="solar:download-minimalistic-bold" width={15} />
                          <Typography variant="caption">
                            {asset.downloadCount.toLocaleString('tr-TR')}
                          </Typography>
                        </Stack>

                        <Button
                          size="small"
                          variant="outlined"
                          color="primary"
                          onClick={(event) => {
                            event.stopPropagation();
                            router.push(`/assets/detail/${asset.slug}`);
                          }}
                        >
                          İncele
                        </Button>
                      </Stack>
                    </Stack>
                  </Stack>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}
