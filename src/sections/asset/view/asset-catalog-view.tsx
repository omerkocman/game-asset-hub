import type { IconifyName } from 'src/components/iconify';
import type { AssetItem, AssetCategory } from 'src/types';

import { useRef, useMemo, useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import Select from '@mui/material/Select';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';

import { useRouter } from 'src/routes/hooks';

import { assetService } from 'src/services';
import { DashboardContent } from 'src/layouts/dashboard';
import { getSubCategoryLabel, ASSET_CATEGORY_LABELS } from 'src/data';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';

import {
  MAX_PRICE_TL,
  MAX_FILE_SIZE_MB,
  AssetFilterSidebar,
  DEFAULT_ASSET_FILTERS,
} from '../asset-filter-sidebar';

import type { AssetFilterState } from '../asset-filter-sidebar';

type SortOption = 'newest' | 'popular' | 'sizeAsc' | 'sizeDesc';

const PAGE_SIZE = 6;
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
  const [searchParams] = useSearchParams();

  const activeCategory = VALID_CATEGORIES.includes(category as AssetCategory)
    ? (category as AssetCategory)
    : undefined;
  const activeSubCategory = searchParams.get('sub') || undefined;

  const [allAssets, setAllAssets] = useState<AssetItem[]>([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [filters, setFilters] = useState<AssetFilterState>(DEFAULT_ASSET_FILTERS);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const loadMoreRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;

    async function loadAssets() {
      const data = await assetService.getAll();
      if (active) {
        setAllAssets(data);
      }
    }

    loadAssets();

    return () => {
      active = false;
    };
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    count += filters.licenses.length;
    count += filters.formats.length;
    if (filters.onlyFree) count += 1;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < MAX_PRICE_TL) count += 1;
    if (filters.sizeRange[0] > 0 || filters.sizeRange[1] < MAX_FILE_SIZE_MB) count += 1;
    if (filters.minDownloads > 0) count += 1;
    return count;
  }, [filters]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    const list = allAssets.filter((item) => {
      const matchesCategory = !activeCategory || item.category === activeCategory;
      const matchesSub = !activeSubCategory || item.subCategory === activeSubCategory;
      const matchesFree = !filters.onlyFree || item.price === 0;
      const matchesPrice =
        filters.onlyFree ||
        (item.price >= filters.priceRange[0] && item.price <= filters.priceRange[1]);
      const matchesLicense =
        filters.licenses.length === 0 || filters.licenses.includes(item.licenseType);
      const matchesFormat =
        filters.formats.length === 0 ||
        filters.formats.some((fmt) =>
          item.fileFormats.map((f) => f.toLowerCase()).includes(fmt.toLowerCase())
        );
      const matchesSize =
        item.fileSizeMb >= filters.sizeRange[0] && item.fileSizeMb <= filters.sizeRange[1];
      const matchesDownloads = item.downloadCount >= filters.minDownloads;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.authorName.toLowerCase().includes(query);

      return (
        matchesCategory &&
        matchesSub &&
        matchesFree &&
        matchesPrice &&
        matchesLicense &&
        matchesFormat &&
        matchesSize &&
        matchesDownloads &&
        matchesQuery
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'popular') return b.downloadCount - a.downloadCount;
      if (sortBy === 'sizeAsc') return a.fileSizeMb - b.fileSizeMb;
      if (sortBy === 'sizeDesc') return b.fileSizeMb - a.fileSizeMb;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [allAssets, activeCategory, activeSubCategory, filters, search, sortBy]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory, activeSubCategory, filters, search, sortBy]);

  const hasMore = visibleCount < filtered.length;
  const visibleAssets = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  useEffect(() => {
    if (!hasMore) return undefined;
    const node = loadMoreRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filtered.length));
        }
      },
      { rootMargin: '160px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, filtered.length]);

  const handleSelectCategory = (nextCategory: 'all' | AssetCategory, subCategory?: string) => {
    if (nextCategory === 'all') {
      router.push('/assets');
    } else if (subCategory) {
      router.push(`/assets/${nextCategory}?sub=${subCategory}`);
    } else {
      router.push(`/assets/${nextCategory}`);
    }
    setMobileFiltersOpen(false);
  };

  const handleReset = () => {
    setFilters(DEFAULT_ASSET_FILTERS);
    setSearch('');
  };

  const pageTitle = activeCategory
    ? activeSubCategory
      ? getSubCategoryLabel(activeCategory, activeSubCategory)
      : ASSET_CATEGORY_LABELS[activeCategory]
    : 'Asset Kütüphanesi';

  const sidebarContent = (
    <AssetFilterSidebar
      allAssets={allAssets}
      activeCategory={activeCategory}
      activeSubCategory={activeSubCategory}
      filters={filters}
      onSelectCategory={handleSelectCategory}
      onFiltersChange={setFilters}
      onReset={handleReset}
      activeFilterCount={activeFilterCount}
    />
  );

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={0.5} sx={{ mb: 3 }}>
        <Typography variant="h4">{pageTitle}</Typography>
        <Typography variant="body2" color="text.secondary">
          1 - {visibleAssets.length} arası toplam {filtered.length} dijital paket gösteriliyor
        </Typography>
      </Stack>

      <Grid container spacing={3} alignItems="flex-start">
        <Grid size={{ xs: 12, lg: 3 }} sx={{ display: { xs: 'none', lg: 'block' } }}>
          <Card
            sx={{
              p: 2.5,
              position: 'sticky',
              top: 132,
              maxHeight: 'calc(100vh - 156px)',
              overflowY: 'auto',
            }}
          >
            {sidebarContent}
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 9 }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={1.5}
            alignItems={{ xs: 'stretch', md: 'center' }}
            justifyContent="space-between"
            sx={{ mb: 3 }}
          >
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap alignItems="center">
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                startIcon={<Iconify icon="ic:round-filter-list" width={18} />}
                onClick={() => setMobileFiltersOpen(true)}
                sx={{ display: { xs: 'inline-flex', lg: 'none' } }}
              >
                Filtreler {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
              </Button>

              <TextField
                size="small"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Paket ara..."
                sx={{ minWidth: { sm: 240 } }}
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
            </Stack>

            <Select
              size="small"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              sx={{ minWidth: 185 }}
            >
              <MenuItem value="popular">Sırala: Popülerlik</MenuItem>
              <MenuItem value="newest">Sırala: En Yeniler</MenuItem>
              <MenuItem value="sizeAsc">Boyut: Küçükten Büyüğe</MenuItem>
              <MenuItem value="sizeDesc">Boyut: Büyükten Küçüğe</MenuItem>
            </Select>
          </Stack>

          <Grid container spacing={2.5}>
            {visibleAssets.map((asset) => (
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
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      '& .catalog-cover': { transform: 'scale(1.04)' },
                    },
                  }}
                >
                  <Box sx={{ position: 'relative' }}>
                    <Box sx={{ overflow: 'hidden' }}>
                      <Box
                        className="catalog-cover"
                        component="img"
                        src={asset.thumbnailUrl}
                        alt={asset.title}
                        sx={{
                          width: 1,
                          height: 185,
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
                        top: 10,
                        left: 10,
                        color: 'common.white',
                        bgcolor: 'rgba(20, 26, 33, 0.82)',
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      {ASSET_CATEGORY_LABELS[asset.category]}
                    </Label>
                    {asset.price === 0 && (
                      <Label
                        color="success"
                        variant="filled"
                        startIcon={<Iconify icon="solar:star-bold" width={12} />}
                        sx={{ position: 'absolute', top: 10, right: 10 }}
                      >
                        Ücretsiz
                      </Label>
                    )}
                  </Box>

                  <Stack spacing={1} sx={{ p: 2.25, pt: 3.25, flexGrow: 1 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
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
                      >
                        {asset.authorName}
                      </Link>
                      <Typography variant="caption" color="text.secondary">
                        {asset.fileSizeMb} MB
                      </Typography>
                    </Stack>

                    <Typography variant="subtitle1" sx={{ lineHeight: 1.35 }}>
                      {asset.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                      {asset.shortDescription}
                    </Typography>

                    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                      {asset.fileFormats.slice(0, 4).map((fmt) => (
                        <Chip key={fmt} label={fmt} size="small" variant="outlined" />
                      ))}
                    </Stack>

                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      sx={{ pt: 1 }}
                    >
                      <Typography variant="subtitle2" color="primary.main" fontWeight={700}>
                        {asset.price === 0
                          ? 'Ücretsiz'
                          : `${asset.price.toLocaleString('tr-TR')} TL`}
                      </Typography>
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
                    </Stack>
                  </Stack>
                </Card>
              </Grid>
            ))}
          </Grid>

          {hasMore && (
            <Box
              ref={loadMoreRef}
              sx={{
                py: 4,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1.5,
              }}
            >
              <Stack direction="row" spacing={1.25} alignItems="center">
                <CircularProgress size={20} />
                <Typography variant="body2" color="text.secondary">
                  Daha fazla asset yükleniyor...
                </Typography>
              </Stack>
              <Button
                size="small"
                variant="outlined"
                color="inherit"
                onClick={() => setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filtered.length))}
              >
                Daha Fazla Göster ({filtered.length - visibleAssets.length} kaldı)
              </Button>
            </Box>
          )}

          {filtered.length === 0 && (
            <Card sx={{ p: 5, textAlign: 'center' }}>
              <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
                Seçtiğiniz filtrelere uygun dijital asset bulunamadı.
              </Typography>
              <Button variant="outlined" onClick={handleReset}>
                Filtreleri Temizle
              </Button>
            </Card>
          )}
        </Grid>
      </Grid>

      <Drawer
        anchor="left"
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        slotProps={{ paper: { sx: { width: 300, p: 2.5 } } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
          <IconButton onClick={() => setMobileFiltersOpen(false)} aria-label="Kapat">
            <Iconify icon="mingcute:close-line" width={20} />
          </IconButton>
        </Box>
        {sidebarContent}
      </Drawer>
    </DashboardContent>
  );
}
