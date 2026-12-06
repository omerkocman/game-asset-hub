import type { AssetItem, AssetCategory } from 'src/types';
import type { IconifyName } from 'src/components/iconify';

import { varAlpha } from 'minimal-shared/utils';
import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { ASSET_CATEGORY_LABELS } from 'src/data';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

type Props = {
  assets: AssetItem[];
  autoPlayInterval?: number;
};

const CATEGORY_ICONS: Record<AssetCategory, IconifyName> = {
  '3d-models': 'solar:box-bold-duotone',
  '2d-ui': 'solar:layers-bold-duotone',
  audio: 'solar:music-notes-bold-duotone',
  'vfx-shaders': 'solar:magic-stick-3-bold-duotone',
};

export function HomeAssetSlider({ assets, autoPlayInterval = 5000 }: Props) {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = assets.length;

  useEffect(() => {
    if (activeIndex >= total && total > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, total]);

  const handleNext = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    if (total === 0) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || isPaused) return undefined;

    const timer = window.setInterval(handleNext, autoPlayInterval);
    return () => window.clearInterval(timer);
  }, [total, isPaused, autoPlayInterval, handleNext]);

  if (total === 0) {
    return (
      <Card
        sx={{
          minHeight: { xs: 340, md: 430 },
          p: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          bgcolor: 'background.neutral',
          border: (theme) => `1px dashed ${theme.vars.palette.divider}`,
        }}
      >
        <Stack spacing={2} alignItems="center" maxWidth={420}>
          <Iconify icon="solar:box-bold-duotone" width={48} sx={{ color: 'text.disabled' }} />
          <Typography variant="h5">Öne Çıkan Vitrin Boş</Typography>
          <Typography variant="body2" color="text.secondary">
            Henüz ana sayfa vitrininde gösterilecek dijital asset seçilmemiş. Yönetim panelinden
            paket ekleyip Slider alanında öne çıkarabilirsiniz.
          </Typography>
          <Button component={RouterLink} href="/assets" variant="outlined" color="inherit">
            Asset Kütüphanesini İncele
          </Button>
        </Stack>
      </Card>
    );
  }

  const current = assets[activeIndex] ?? assets[0];
  const detailPath = `/assets/detail/${current.slug}`;
  const priceText = current.price === 0 ? 'Ücretsiz' : `${current.price.toLocaleString('tr-TR')} TL`;

  return (
    <Card
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: 360, md: 430 },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        cursor: 'pointer',
      }}
      onClick={() => router.push(detailPath)}
    >
      <Box
        component="img"
        src={current.thumbnailUrl}
        alt={current.title}
        sx={{
          inset: 0,
          width: 1,
          height: 1,
          objectFit: 'cover',
          position: 'absolute',
          transition: 'transform 0.5s ease',
        }}
      />

      <Box
        sx={(theme) => ({
          inset: 0,
          position: 'absolute',
          background: `linear-gradient(to top, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.94)} 12%, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.52)} 55%, ${varAlpha(theme.vars.palette.grey['900Channel'], 0.2)} 100%)`,
        })}
      />

      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{
          top: 20,
          left: 20,
          right: 20,
          zIndex: 2,
          position: 'absolute',
        }}
      >
        <Label
          variant="filled"
          startIcon={<Iconify icon={CATEGORY_ICONS[current.category]} width={15} />}
          sx={{
            color: 'common.white',
            bgcolor: 'rgba(20, 26, 33, 0.82)',
            backdropFilter: 'blur(6px)',
          }}
        >
          {ASSET_CATEGORY_LABELS[current.category]}
        </Label>

        <Stack direction="row" spacing={1} onClick={(event) => event.stopPropagation()}>
          <IconButton
            size="small"
            aria-label="Önceki ürün"
            onClick={handlePrev}
            sx={(theme) => ({
              color: 'common.white',
              bgcolor: varAlpha(theme.vars.palette.grey['900Channel'], 0.48),
              '&:hover': { bgcolor: varAlpha(theme.vars.palette.grey['900Channel'], 0.72) },
            })}
          >
            <Iconify
              icon="eva:arrow-ios-forward-fill"
              width={18}
              sx={{ transform: 'rotate(180deg)' }}
            />
          </IconButton>

          <IconButton
            size="small"
            aria-label="Sonraki ürün"
            onClick={handleNext}
            sx={(theme) => ({
              color: 'common.white',
              bgcolor: varAlpha(theme.vars.palette.grey['900Channel'], 0.48),
              '&:hover': { bgcolor: varAlpha(theme.vars.palette.grey['900Channel'], 0.72) },
            })}
          >
            <Iconify icon="eva:arrow-ios-forward-fill" width={18} />
          </IconButton>
        </Stack>
      </Stack>

      <Stack
        spacing={2}
        sx={{
          zIndex: 2,
          position: 'relative',
          p: { xs: 3, md: 4 },
          color: 'common.white',
          maxWidth: 780,
        }}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {current.fileFormats.slice(0, 4).map((fmt) => (
            <Chip
              key={fmt}
              label={fmt}
              size="small"
              sx={(theme) => ({
                color: 'common.white',
                bgcolor: varAlpha(theme.vars.palette.common.whiteChannel, 0.16),
                backdropFilter: 'blur(6px)',
              })}
            />
          ))}
        </Stack>

        <Typography variant="h3" sx={{ color: 'common.white' }}>
          {current.title}
        </Typography>

        <Typography
          variant="body1"
          sx={(theme) => ({
            color: varAlpha(theme.vars.palette.common.whiteChannel, 0.86),
          })}
        >
          {current.shortDescription}
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
          sx={{ pt: 1 }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Typography variant="h5" sx={{ color: 'primary.light' }}>
              {priceText}
            </Typography>

            <Button
              variant="contained"
              color="primary"
              endIcon={<Iconify icon="eva:arrow-ios-forward-fill" width={18} />}
              onClick={(event) => {
                event.stopPropagation();
                router.push(detailPath);
              }}
            >
              Detayı İncele
            </Button>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            onClick={(event) => event.stopPropagation()}
          >
            {assets.map((asset, index) => (
              <Box
                key={asset.id}
                component="button"
                type="button"
                aria-label={`Slayt ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                sx={(theme) => ({
                  p: 0,
                  border: 0,
                  height: 8,
                  borderRadius: 1,
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  width: index === activeIndex ? 28 : 8,
                  bgcolor:
                    index === activeIndex
                      ? 'primary.main'
                      : varAlpha(theme.vars.palette.common.whiteChannel, 0.45),
                })}
              />
            ))}
          </Stack>
        </Stack>
      </Stack>
    </Card>
  );
}
