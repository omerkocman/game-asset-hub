import type { IconifyName } from 'src/components/iconify';
import type { AssetItem, GameEngine, AssetCategory } from 'src/types';

import { useParams } from 'react-router-dom';
import { useMemo, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { useRouter } from 'src/routes/hooks';

import { assetService } from 'src/services';
import { ASSET_CATEGORY_LABELS } from 'src/data';
import { DashboardContent } from 'src/layouts/dashboard';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';

const ENGINES: ('Tümü' | GameEngine)[] = ['Tümü', 'Unity', 'Unreal Engine', 'Godot', 'Blender'];

type SortOption = 'newest' | 'popular' | 'priceAsc' | 'priceDesc';

const VALID_CATEGORIES: AssetCategory[] = ['3d-models', '2d-ui', 'audio', 'vfx-shaders'];

const CATEGORY_ICONS: Record<AssetCategory, IconifyName> = {
  '3d-models': 'solar:box-bold-duotone',
  '2d-ui': 'solar:layers-bold-duotone',
  audio: 'solar:music-notes-bold-duotone',
  'vfx-shaders': 'solar:magic-stick-3-bold-duotone',
};

export function AssetCatalogView() {
  const router = useRouter();
  const { category } = useParams<{ category?: string }>();

  const activeCategory = VALID_CATEGORIES.includes(category as AssetCategory)
    ? (category as AssetCategory)
    : undefined;

  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [search, setSearch] = useState('');
  const [engine, setEngine] = useState<'Tümü' | GameEngine>('Tümü');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  useEffect(() => {
    let active = true;

    async function loadAssets() {
      const data = activeCategory
        ? await assetService.getByCategory(activeCategory)
        : await assetService.getAll();
      if (active) {
        setAssets(data);
      }
    }

    loadAssets();

    return () => {
      active = false;
    };
  }, [activeCategory]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = assets.filter((item) => {
      const matchesEngine = engine === 'Tümü' || item.engineCompatibility.includes(engine);
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query);
      return matchesEngine && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'popular') return b.downloadCount - a.downloadCount;
      if (sortBy === 'priceAsc') return a.price - b.price;
      if (sortBy === 'priceDesc') return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [assets, engine, search, sortBy]);

  const pageTitle = activeCategory ? ASSET_CATEGORY_LABELS[activeCategory] : 'Asset Kütüphanesi';

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: 4 }}>
        <Typography variant="h4">{pageTitle}</Typography>
        <Typography variant="body2" color="text.secondary">
          Projelerinizde doğrudan kullanabileceğiniz lisanslı oyun geliştirme paketleri.
        </Typography>
      </Stack>

      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', md: 'center' }}
        justifyContent="space-between"
        sx={{ mb: 4 }}
      >
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {ENGINES.map((item) => (
            <Chip
              key={item}
              label={item}
              clickable
              color={engine === item ? 'primary' : 'default'}
              variant={engine === item ? 'filled' : 'outlined'}
              onClick={() => setEngine(item)}
            />
          ))}
        </Stack>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
          <TextField
            size="small"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Asset ara..."
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Iconify icon="eva:search-fill" width={18} sx={{ color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              },
            }}
          />

          <Select
            size="small"
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as SortOption)}
            sx={{ minWidth: 170 }}
          >
            <MenuItem value="newest">En Yeniler</MenuItem>
            <MenuItem value="popular">En Çok İndirilen</MenuItem>
            <MenuItem value="priceAsc">Fiyat: Artan</MenuItem>
            <MenuItem value="priceDesc">Fiyat: Azalan</MenuItem>
          </Select>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        {filtered.map((asset) => {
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
                  transition: 'transform 0.2s ease',
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <Box
                    component="img"
                    src={asset.thumbnailUrl}
                    alt={asset.title}
                    sx={{ width: 1, height: 210, objectFit: 'cover' }}
                  />
                  <Label
                    color="info"
                    variant="filled"
                    startIcon={<Iconify icon={CATEGORY_ICONS[asset.category]} width={14} />}
                    sx={{ position: 'absolute', top: 12, left: 12 }}
                  >
                    {ASSET_CATEGORY_LABELS[asset.category]}
                  </Label>
                  {asset.price === 0 && (
                    <Label
                      color="success"
                      variant="filled"
                      startIcon={<Iconify icon="solar:star-bold" width={13} />}
                      sx={{ position: 'absolute', top: 12, right: 12 }}
                    >
                      Ücretsiz
                    </Label>
                  )}
                </Box>

                <Stack spacing={1.5} sx={{ p: 2.5, flexGrow: 1 }}>
                  <Typography variant="subtitle1">{asset.title}</Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                    {asset.shortDescription}
                  </Typography>

                  <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                    {asset.engineCompatibility.map((eng) => (
                      <Chip key={eng} label={eng} size="small" variant="outlined" />
                    ))}
                  </Stack>

                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    sx={{ pt: 1 }}
                  >
                    <Typography variant="h6" color="primary.main">
                      {priceText}
                    </Typography>
                    <Stack direction="row" spacing={0.5} alignItems="center" sx={{ color: 'text.secondary' }}>
                      <Iconify icon="solar:download-minimalistic-bold" width={15} />
                      <Typography variant="caption">
                        {asset.downloadCount.toLocaleString('tr-TR')}
                      </Typography>
                    </Stack>
                  </Stack>
                </Stack>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {filtered.length === 0 && (
        <Card sx={{ p: 5, textAlign: 'center' }}>
          <Typography variant="subtitle1">Bu kriterlere uygun dijital asset bulunamadı.</Typography>
        </Card>
      )}
    </DashboardContent>
  );
}
