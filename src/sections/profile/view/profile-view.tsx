import type { AssetItem, LicenseType, AssetCategory } from 'src/types';
import type { UploadedAssetFile } from 'src/components/asset-file-uploader';

import { useSearchParams } from 'react-router-dom';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Alert from '@mui/material/Alert';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import InputLabel from '@mui/material/InputLabel';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { toast } from 'src/utils/toast';

import { assetService } from 'src/services';
import { useAuth } from 'src/contexts/auth-context';
import { DashboardContent } from 'src/layouts/dashboard';
import { ASSET_CATEGORY_TREE, getSubCategoryLabel, ASSET_CATEGORY_LABELS } from 'src/data';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { AssetFileUploader, computeAssetFileSummary } from 'src/components/asset-file-uploader';
import {
  ChartCategoryFilter,
  getAvailableCategories,
  formatSelectedCategoriesLabel,
} from 'src/components/chart-category-filter';

import { AnalyticsCurrentVisits } from 'src/sections/overview/analytics-current-visits';
import { AnalyticsWidgetSummary } from 'src/sections/overview/analytics-widget-summary';
import { AnalyticsConversionRates } from 'src/sections/overview/analytics-conversion-rates';

type PeriodFilter = 'all' | 'yearly' | 'monthly' | 'weekly';

type ProfileViewProps = {
  mode?: 'profile' | 'products';
};

const DEFAULT_THUMBNAIL = '/assets/images/game-assets/fantasy-kingdom-3d.jpg';
const CHART_PALETTE_4 = ['#1877F2', '#FFD666', '#8E33FF', '#FF5630'];
const CHART_PALETTE_3 = ['#1877F2', '#FFD666', '#8E33FF'];

const PERIOD_OPTIONS: {
  key: PeriodFilter;
  label: string;
  multiplier: number;
  percentDelta: number;
  categories: string[];
}[] = [
  { key: 'all', label: 'Tümü', multiplier: 1, percentDelta: 19.4, categories: ['2023', '2024', '2025', '2026'] },
  { key: 'yearly', label: 'Yıllık', multiplier: 0.78, percentDelta: 14.2, categories: ['Ç1', 'Ç2', 'Ç3', 'Ç4'] },
  { key: 'monthly', label: 'Aylık', multiplier: 0.24, percentDelta: 9.6, categories: ['H1', 'H2', 'H3', 'H4'] },
  { key: 'weekly', label: 'Haftalık', multiplier: 0.08, percentDelta: 4.8, categories: ['Pzt', 'Çar', 'Cum', 'Paz'] },
];

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Dosya okunamadı'));
    reader.readAsDataURL(file);
  });
}

function resolveProductTab(tabParam: string | null): number {
  if (tabParam === 'publish') return 2;
  if (tabParam === 'stats') return 1;
  return 0;
}

export function ProfileView({ mode = 'profile' }: ProfileViewProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const router = useRouter();
  const { user, isAdmin } = useAuth();

  const [tab, setTab] = useState(() => resolveProductTab(searchParams.get('tab')));
  const [myAssets, setMyAssets] = useState<AssetItem[]>([]);
  const [deleteTarget, setDeleteTarget] = useState<AssetItem | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<AssetCategory>('3d-models');
  const [subCategory, setSubCategory] = useState('environments');
  const [price, setPrice] = useState('0');
  const [licenseType, setLicenseType] = useState<LicenseType>('Açık Kaynak');
  const [uploadedFiles, setUploadedFiles] = useState<UploadedAssetFile[]>([]);
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [featuresText, setFeaturesText] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState(DEFAULT_THUMBNAIL);
  const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
  const [publishFeedback, setPublishFeedback] = useState<string | null>(null);

  const [periodFilter, setPeriodFilter] = useState<PeriodFilter>('all');
  const [pieFilter, setPieFilter] = useState<AssetCategory[]>([]);
  const [barFilter, setBarFilter] = useState<AssetCategory[]>([]);
  const [licenseFilter, setLicenseFilter] = useState<AssetCategory[]>([]);

  useEffect(() => {
    setTab(resolveProductTab(searchParams.get('tab')));
  }, [searchParams]);

  const loadMyAssets = useCallback(async () => {
    if (!user) return;
    const list = await assetService.getByAuthorSlug(user.slug);
    setMyAssets(list);
  }, [user]);

  useEffect(() => {
    loadMyAssets();
  }, [loadMyAssets]);

  const subCategoryOptions = useMemo(() => {
    const node = ASSET_CATEGORY_TREE.find((item) => item.key === category);
    return node?.subCategories ?? [];
  }, [category]);

  const totalDownloads = useMemo(
    () => myAssets.reduce((sum, item) => sum + item.downloadCount, 0),
    [myAssets]
  );

  const avgSizeMb = useMemo(
    () =>
      myAssets.length
        ? Math.round(myAssets.reduce((sum, item) => sum + item.fileSizeMb, 0) / myAssets.length)
        : 0,
    [myAssets]
  );

  const activePeriod = useMemo(
    () => PERIOD_OPTIONS.find((item) => item.key === periodFilter) ?? PERIOD_OPTIONS[0],
    [periodFilter]
  );

  const periodDownloads = Math.round(totalDownloads * activePeriod.multiplier);

  const myAvailableCategories = useMemo(() => getAvailableCategories(myAssets), [myAssets]);

  const myCategoryDistribution = useMemo(() => {
    if (pieFilter.length === 1) {
      const cat = pieFilter[0];
      const scoped = myAssets.filter((item) => item.category === cat);
      const subMap = new Map<string, number>();
      scoped.forEach((item) => {
        const key = item.subCategory || 'other';
        subMap.set(key, (subMap.get(key) ?? 0) + 1);
      });
      return Array.from(subMap.entries()).map(([subKey, count]) => ({
        label: getSubCategoryLabel(cat, subKey),
        value: count,
      }));
    }
    const targetCats = pieFilter.length === 0 ? myAvailableCategories : pieFilter;
    return targetCats
      .map((cat) => ({
        label: ASSET_CATEGORY_LABELS[cat],
        value: myAssets.filter((item) => item.category === cat).length,
      }))
      .filter((item) => item.value > 0);
  }, [myAssets, pieFilter, myAvailableCategories]);

  const myAssetDownloadsBar = useMemo(() => {
    const scoped =
      barFilter.length === 0
        ? myAssets
        : myAssets.filter((item) => barFilter.includes(item.category));
    const sorted = [...scoped].sort((a, b) => b.downloadCount - a.downloadCount);
    return {
      categories: sorted.map((item) =>
        item.title.length > 26 ? `${item.title.slice(0, 26)}…` : item.title
      ),
      series: [
        {
          name: 'İndirme',
          data: sorted.map((item) => Math.round(item.downloadCount * activePeriod.multiplier)),
        },
      ],
    };
  }, [myAssets, barFilter, activePeriod.multiplier]);

  const myLicenseDistribution = useMemo(() => {
    const scoped =
      licenseFilter.length === 0
        ? myAssets
        : myAssets.filter((item) => licenseFilter.includes(item.category));
    const licenses: LicenseType[] = ['Açık Kaynak', 'Standart', 'Ticari'];
    return licenses
      .map((lic) => ({
        label: lic,
        value: scoped.filter((item) => item.licenseType === lic).length,
      }))
      .filter((item) => item.value > 0);
  }, [myAssets, licenseFilter]);

  if (!user) {
    return (
      <DashboardContent maxWidth="md">
        <Card sx={{ p: { xs: 4, md: 6 }, textAlign: 'center' }}>
          <Stack spacing={2} alignItems="center">
            <Iconify
              icon="solar:users-group-rounded-bold-duotone"
              width={52}
              sx={{ color: 'primary.main' }}
            />
            <Typography variant="h4">
              {mode === 'profile' ? 'Profilim' : 'Ürünlerim'}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 440 }}>
              Profilini görüntülemek, ürünlerini yönetmek ve yeni paket paylaşmak için giriş yap.
            </Typography>
            <Button component={RouterLink} href="/sign-in" variant="contained" size="large">
              Giriş Yap
            </Button>
          </Stack>
        </Card>
      </DashboardContent>
    );
  }

  const handleTabChange = (next: number) => {
    setTab(next);
    const map = ['', 'stats', 'publish'];
    const query = map[next];
    if (query) {
      setSearchParams({ tab: query }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const handleThumbnailUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setThumbnailUrl(dataUrl);
  };

  const handleGalleryUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    const urls = await Promise.all(files.map((file) => readFileAsDataUrl(file)));
    setGalleryUrls((prev) => [...prev, ...urls]);
  };

  const handlePublishAsset = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!title.trim() || !shortDescription.trim()) return;

    const { formats, totalSizeMb } = computeAssetFileSummary(uploadedFiles);

    const features = featuresText
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    const finalThumb = thumbnailUrl.trim() || DEFAULT_THUMBNAIL;

    await assetService.create({
      title: title.trim(),
      category,
      subCategory,
      price: Number(price) || 0,
      fileSizeMb: totalSizeMb || 1,
      licenseType,
      engineCompatibility: ['Unity', 'Unreal Engine', 'Godot'],
      fileFormats: formats.length ? formats : ['.zip'],
      shortDescription: shortDescription.trim(),
      description: description.trim() || shortDescription.trim(),
      features: features.length ? features : ['Geliştirici tarafından paylaşılan dijital varlık'],
      thumbnailUrl: finalThumb,
      galleryUrls: [finalThumb, ...galleryUrls.filter((u) => u !== finalThumb)],
      authorName: user.name,
      authorSlug: user.slug,
      authorAvatarUrl: user.avatarUrl,
    });

    setTitle('');
    setPrice('0');
    setUploadedFiles([]);
    setShortDescription('');
    setDescription('');
    setFeaturesText('');
    setThumbnailUrl(DEFAULT_THUMBNAIL);
    setGalleryUrls([]);
    setPublishFeedback('Yeni paket kütüphanede yayınlandı.');
    toast.success('Yeni paket başarıyla yayınlandı.');
    await loadMyAssets();
  };

  const handleConfirmDeleteMyAsset = async () => {
    if (!deleteTarget) return;
    const deletedTitle = deleteTarget.title;
    await assetService.remove(deleteTarget.id);
    setDeleteTarget(null);
    toast.success(`${deletedTitle} silindi.`);
    await loadMyAssets();
  };

  const handleCancelDeleteMyAsset = () => {
    setDeleteTarget(null);
    toast.info('Silme işlemi iptal edildi.');
  };

  const userInterests = user.interests ?? [];

  if (mode === 'profile') {
    return (
      <DashboardContent maxWidth="xl">
        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={3}
            alignItems={{ xs: 'flex-start', md: 'center' }}
            justifyContent="space-between"
          >
            <Stack direction="row" spacing={2.5} alignItems="center">
              <Avatar
                src={user.avatarUrl}
                alt={user.name}
                sx={{
                  width: 88,
                  height: 88,
                  border: (theme) => `3px solid ${theme.vars.palette.primary.main}`,
                }}
              >
                {user.name.charAt(0)}
              </Avatar>

              <Box>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                  <Typography variant="h4">{user.name}</Typography>
                  <Label color={isAdmin ? 'primary' : 'info'} variant="soft">
                    {isAdmin ? 'Yönetici' : 'Geliştirici'}
                  </Label>
                </Stack>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 520, mb: 1.5 }}>
                  {user.bio || 'ForgePixel dijital asset geliştiricisi.'}
                </Typography>
                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap alignItems="center">
                  {userInterests.map((interest) => (
                    <Label key={interest} color="primary" variant="soft">
                      {interest}
                    </Label>
                  ))}
                  <Chip
                    component={RouterLink}
                    href="/settings"
                    clickable
                    size="small"
                    variant="outlined"
                    label={userInterests.length ? 'Etiketleri Düzenle' : '+ İlgi Alanı Seç'}
                    sx={{ textDecoration: 'none' }}
                  />
                </Stack>
              </Box>
            </Stack>

            <Stack direction="row" spacing={2.5} alignItems="center" flexWrap="wrap" useFlexGap>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="primary.main">
                  {myAssets.length}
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

              <Stack direction="row" spacing={1}>
                <Button
                  variant="contained"
                  startIcon={<Iconify icon="mingcute:add-line" width={18} />}
                  onClick={() => handleTabChange(2)}
                >
                  Yeni Ürün Paylaş
                </Button>
                <Button
                  component={RouterLink}
                  href="/settings"
                  variant="outlined"
                  color="inherit"
                  startIcon={<Iconify icon="solar:settings-bold-duotone" width={18} />}
                >
                  Ayarlar
                </Button>
              </Stack>
            </Stack>
          </Stack>
        </Card>

        <Card sx={{ mb: 3, px: 2 }}>
          <Tabs
            value={tab}
            onChange={(_, value: number) => handleTabChange(value)}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab
              icon={<Iconify icon="solar:box-bold-duotone" width={18} />}
              iconPosition="start"
              label={`Ürünlerim (${myAssets.length})`}
            />
            <Tab
              icon={<Iconify icon="solar:chart-2-bold-duotone" width={18} />}
              iconPosition="start"
              label="Ürün İstatistiklerim"
            />
            <Tab
              icon={<Iconify icon="mingcute:add-line" width={18} />}
              iconPosition="start"
              label="Yeni Ürün Paylaş"
            />
          </Tabs>
        </Card>

        {tab === 0 && (
          <>
            {myAssets.length === 0 ? (
              <Card sx={{ p: 5, textAlign: 'center' }}>
                <Stack spacing={2} alignItems="center">
                  <Iconify icon="solar:box-bold-duotone" width={48} sx={{ color: 'text.disabled' }} />
                  <Typography variant="h6">Henüz paylaştığın bir ürün yok</Typography>
                  <Button variant="contained" onClick={() => handleTabChange(2)}>
                    İlk Ürününü Paylaş
                  </Button>
                </Stack>
              </Card>
            ) : (
              <Grid container spacing={3}>
                {myAssets.map((asset) => (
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
                          sx={{ width: 1, height: 190, objectFit: 'cover', display: 'block' }}
                        />
                        <Label
                          variant="filled"
                          sx={{
                            position: 'absolute',
                            top: 10,
                            left: 10,
                            color: 'common.white',
                            bgcolor: 'rgba(20, 26, 33, 0.82)',
                          }}
                        >
                          {ASSET_CATEGORY_LABELS[asset.category]}
                        </Label>
                      </Box>

                      <Stack spacing={1.25} sx={{ p: 2.25, flexGrow: 1 }}>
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

                        <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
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
                            {asset.price === 0
                              ? 'Ücretsiz'
                              : `${asset.price.toLocaleString('tr-TR')} TL`}
                          </Typography>

                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="caption" color="text.secondary">
                              {asset.downloadCount.toLocaleString('tr-TR')} indirme
                            </Typography>
                            <IconButton
                              size="small"
                              color="error"
                              aria-label="Sil"
                              onClick={() => setDeleteTarget(asset)}
                            >
                              <Iconify icon="solar:trash-bin-trash-bold" width={17} />
                            </IconButton>
                          </Stack>
                        </Stack>
                      </Stack>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </>
        )}

        {tab === 1 && (
          <Grid container spacing={3}>
            <Grid size={{ xs: 12 }}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
                spacing={1.5}
              >
                <Typography variant="subtitle1">
                  Dönem Özeti ({activePeriod.label})
                </Typography>
                <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                  {PERIOD_OPTIONS.map((opt) => (
                    <Chip
                      key={opt.key}
                      size="small"
                      label={opt.label}
                      clickable
                      color={periodFilter === opt.key ? 'primary' : 'default'}
                      variant={periodFilter === opt.key ? 'filled' : 'outlined'}
                      onClick={() => setPeriodFilter(opt.key)}
                    />
                  ))}
                </Stack>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <AnalyticsWidgetSummary
                title="Yayınladığım Paketler"
                percent={12.5}
                total={myAssets.length}
                color="primary"
                icon={<img alt="Paketlerim" src="/assets/icons/glass/ic-glass-bag.svg" />}
                chart={{
                  categories: activePeriod.categories,
                  series: [1, Math.max(1, myAssets.length - 1), myAssets.length, myAssets.length],
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <AnalyticsWidgetSummary
                title={`Ürünlerimin İndirmesi (${activePeriod.label})`}
                percent={activePeriod.percentDelta}
                total={periodDownloads}
                color="warning"
                icon={<img alt="İndirmelerim" src="/assets/icons/glass/ic-glass-buy.svg" />}
                chart={{
                  categories: activePeriod.categories,
                  series: [
                    Math.round(periodDownloads * 0.4),
                    Math.round(periodDownloads * 0.65),
                    Math.round(periodDownloads * 0.85),
                    periodDownloads,
                  ],
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <AnalyticsWidgetSummary
                title="Ortalama Dosya Boyutu (MB)"
                percent={4.1}
                total={avgSizeMb}
                color="secondary"
                icon={<img alt="Boyut" src="/assets/icons/glass/ic-glass-users.svg" />}
                chart={{
                  categories: activePeriod.categories,
                  series: [avgSizeMb, avgSizeMb, avgSizeMb, avgSizeMb],
                }}
              />
            </Grid>

            {myAssets.length === 0 ? (
              <Grid size={{ xs: 12 }}>
                <Card sx={{ p: 5, textAlign: 'center' }}>
                  <Typography variant="body1" color="text.secondary">
                    Grafiklerin oluşması için en az bir paket paylaşmalısın.
                  </Typography>
                </Card>
              </Grid>
            ) : (
              <>
                <Grid size={{ xs: 12, md: 6 }}>
                  <AnalyticsCurrentVisits
                    title={
                      pieFilter.length === 1
                        ? `${ASSET_CATEGORY_LABELS[pieFilter[0]]} Alt Kategori Dağılımı`
                        : 'Ürünlerimin Tür Dağılımı'
                    }
                    subheader={`Seçim: ${formatSelectedCategoriesLabel(pieFilter)}`}
                    action={
                      <ChartCategoryFilter
                        selected={pieFilter}
                        availableCategories={myAvailableCategories}
                        onChange={setPieFilter}
                      />
                    }
                    chart={{
                      colors: CHART_PALETTE_4,
                      series: myCategoryDistribution,
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, md: 6 }}>
                  <AnalyticsCurrentVisits
                    title="Lisans Tipine Göre Dağılım"
                    subheader={`Seçim: ${formatSelectedCategoriesLabel(licenseFilter)}`}
                    action={
                      <ChartCategoryFilter
                        selected={licenseFilter}
                        availableCategories={myAvailableCategories}
                        onChange={setLicenseFilter}
                      />
                    }
                    chart={{
                      colors: CHART_PALETTE_3,
                      series: myLicenseDistribution,
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <AnalyticsConversionRates
                    title="Ürünlerimin İndirme Performansı"
                    subheader={`Seçim: ${formatSelectedCategoriesLabel(barFilter)} • ${activePeriod.label}`}
                    action={
                      <ChartCategoryFilter
                        selected={barFilter}
                        availableCategories={myAvailableCategories}
                        onChange={setBarFilter}
                      />
                    }
                    chart={myAssetDownloadsBar}
                  />
                </Grid>
              </>
            )}
          </Grid>
        )}

        {tab === 2 && (
          <Card sx={{ p: { xs: 3, md: 4 }, maxWidth: 820 }}>
            <Typography variant="h5" sx={{ mb: 0.5 }}>
              Yeni Paket Paylaş
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Paylaştığın paket doğrudan <strong>{user.name}</strong> profiline bağlanır ve
              kütüphanede yayına alınır.
            </Typography>

            <Box component="form" onSubmit={handlePublishAsset}>
              <Stack spacing={2.5}>
                <TextField
                  fullWidth
                  label="Paket Başlığı"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                />

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel id="prof-pub-cat-label">Kategori</InputLabel>
                      <Select
                        labelId="prof-pub-cat-label"
                        label="Kategori"
                        value={category}
                        onChange={(event) => {
                          const nextCat = event.target.value as AssetCategory;
                          setCategory(nextCat);
                          const firstSub =
                            ASSET_CATEGORY_TREE.find((c) => c.key === nextCat)?.subCategories[0]
                              ?.key ?? '';
                          setSubCategory(firstSub);
                        }}
                      >
                        <MenuItem value="3d-models">3D</MenuItem>
                        <MenuItem value="2d-ui">2D</MenuItem>
                        <MenuItem value="audio">Sounds</MenuItem>
                        <MenuItem value="vfx-shaders">VFX</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel id="prof-pub-sub-label">Alt Kategori</InputLabel>
                      <Select
                        labelId="prof-pub-sub-label"
                        label="Alt Kategori"
                        value={subCategory}
                        onChange={(event) => setSubCategory(event.target.value)}
                      >
                        {subCategoryOptions.map((sub) => (
                          <MenuItem key={sub.key} value={sub.key}>
                            {sub.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      fullWidth
                      type="number"
                      label="Fiyat (TL)"
                      value={price}
                      onChange={(event) => setPrice(event.target.value)}
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <FormControl fullWidth>
                      <InputLabel id="prof-pub-lic-label">Lisans</InputLabel>
                      <Select
                        labelId="prof-pub-lic-label"
                        label="Lisans"
                        value={licenseType}
                        onChange={(event) => setLicenseType(event.target.value as LicenseType)}
                      >
                        <MenuItem value="Açık Kaynak">Açık Kaynak</MenuItem>
                        <MenuItem value="Standart">Standart</MenuItem>
                        <MenuItem value="Ticari">Ticari</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                </Grid>

                <AssetFileUploader files={uploadedFiles} onChange={setUploadedFiles} />

                <TextField
                  fullWidth
                  label="Kısa Açıklama"
                  value={shortDescription}
                  onChange={(event) => setShortDescription(event.target.value)}
                  required
                />

                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Detaylı Açıklama"
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                />

                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Öne Çıkan Özellikler"
                  placeholder="Her satıra bir özellik yazabilirsiniz"
                  value={featuresText}
                  onChange={(event) => setFeaturesText(event.target.value)}
                />

                <Stack spacing={1.5}>
                  <TextField
                    fullWidth
                    label="Kapak Görseli URL"
                    value={thumbnailUrl}
                    onChange={(event) => setThumbnailUrl(event.target.value)}
                  />

                  <Stack direction="row" spacing={1.5}>
                    <Button
                      component="label"
                      variant="outlined"
                      startIcon={<Iconify icon="solar:gallery-bold" width={16} />}
                    >
                      Kapak Görseli Yükle
                      <input hidden type="file" accept="image/*" onChange={handleThumbnailUpload} />
                    </Button>
                    <Button
                      component="label"
                      variant="outlined"
                      color="inherit"
                      startIcon={<Iconify icon="mingcute:add-line" width={16} />}
                    >
                      Galeri Görseli Ekle ({galleryUrls.length})
                      <input
                        hidden
                        multiple
                        type="file"
                        accept="image/*"
                        onChange={handleGalleryUpload}
                      />
                    </Button>
                  </Stack>

                  {thumbnailUrl && (
                    <Box
                      component="img"
                      src={thumbnailUrl}
                      alt="Önizleme"
                      sx={{ width: 1, maxHeight: 200, objectFit: 'cover', borderRadius: 1.5 }}
                    />
                  )}
                </Stack>

                <Box>
                  <Button type="submit" variant="contained" size="large">
                    Paketi Yayınla
                  </Button>
                </Box>

                {publishFeedback && (
                  <Alert
                    severity="success"
                    action={
                      <Button size="small" color="inherit" onClick={() => handleTabChange(0)}>
                        Ürünlerime Git
                      </Button>
                    }
                  >
                    {publishFeedback}
                  </Alert>
                )}
              </Stack>
            </Box>
          </Card>
        )}

        <Dialog
          open={Boolean(deleteTarget)}
          onClose={handleCancelDeleteMyAsset}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle>Ürünü Silmeyi Onayla</DialogTitle>
          <DialogContent dividers>
            <Typography variant="body2" color="text.secondary">
              <strong>{deleteTarget?.title}</strong> paketini silmek istediğinizi onaylıyor musunuz?
              Bu işlem geri alınamaz.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button color="inherit" onClick={handleCancelDeleteMyAsset}>
              Vazgeç
            </Button>
            <Button variant="contained" color="error" onClick={handleConfirmDeleteMyAsset}>
              Evet, Sil
            </Button>
          </DialogActions>
        </Dialog>
      </DashboardContent>
    );
  }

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
          <Typography variant="h4">Ürünlerim</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Yayınladığın paketleri yönet, performans grafiklerini incele ve yeni paket paylaş.
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Iconify icon="mingcute:add-line" width={18} />}
          onClick={() => handleTabChange(2)}
        >
          Yeni Ürün Paylaş
        </Button>
      </Stack>

      <Card sx={{ mb: 3, px: 2 }}>
        <Tabs
          value={tab}
          onChange={(_, value: number) => handleTabChange(value)}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab
            icon={<Iconify icon="solar:box-bold-duotone" width={18} />}
            iconPosition="start"
            label={`Yayındaki Ürünlerim (${myAssets.length})`}
          />
          <Tab
            icon={<Iconify icon="solar:chart-2-bold-duotone" width={18} />}
            iconPosition="start"
            label="Ürün İstatistiklerim"
          />
          <Tab
            icon={<Iconify icon="mingcute:add-line" width={18} />}
            iconPosition="start"
            label="Yeni Ürün Paylaş"
          />
        </Tabs>
      </Card>

      {tab === 0 && (
        <>
          {myAssets.length === 0 ? (
            <Card sx={{ p: 5, textAlign: 'center' }}>
              <Stack spacing={2} alignItems="center">
                <Iconify icon="solar:box-bold-duotone" width={48} sx={{ color: 'text.disabled' }} />
                <Typography variant="h6">Henüz paylaştığın bir ürün yok</Typography>
                <Typography variant="body2" color="text.secondary">
                  İlk 3D model, 2D arayüz, ses veya VFX paketini hemen yayınlayabilirsin.
                </Typography>
                <Button variant="contained" onClick={() => handleTabChange(2)}>
                  İlk Ürününü Paylaş
                </Button>
              </Stack>
            </Card>
          ) : (
            <Grid container spacing={3}>
              {myAssets.map((asset) => (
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
                        sx={{ width: 1, height: 185, objectFit: 'cover', display: 'block' }}
                      />
                      <Label
                        variant="filled"
                        sx={{
                          position: 'absolute',
                          top: 10,
                          left: 10,
                          color: 'common.white',
                          bgcolor: 'rgba(20, 26, 33, 0.82)',
                        }}
                      >
                        {ASSET_CATEGORY_LABELS[asset.category]}
                      </Label>
                    </Box>

                    <Stack spacing={1.25} sx={{ p: 2.25, flexGrow: 1 }}>
                      <Typography variant="subtitle1">{asset.title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                        {asset.shortDescription}
                      </Typography>

                      <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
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
                          {asset.price === 0
                            ? 'Ücretsiz'
                            : `${asset.price.toLocaleString('tr-TR')} TL`}
                        </Typography>

                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography variant="caption" color="text.secondary">
                            {asset.downloadCount.toLocaleString('tr-TR')} indirme
                          </Typography>
                          <IconButton
                            size="small"
                            color="error"
                            aria-label="Sil"
                            onClick={() => setDeleteTarget(asset)}
                          >
                            <Iconify icon="solar:trash-bin-trash-bold" width={17} />
                          </IconButton>
                        </Stack>
                      </Stack>
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </>
      )}

      {tab === 1 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12 }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              alignItems={{ xs: 'flex-start', sm: 'center' }}
              justifyContent="space-between"
              spacing={1.5}
            >
              <Typography variant="subtitle1">
                Dönem Özeti ({activePeriod.label})
              </Typography>
              <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                {PERIOD_OPTIONS.map((opt) => (
                  <Chip
                    key={opt.key}
                    size="small"
                    label={opt.label}
                    clickable
                    color={periodFilter === opt.key ? 'primary' : 'default'}
                    variant={periodFilter === opt.key ? 'filled' : 'outlined'}
                    onClick={() => setPeriodFilter(opt.key)}
                  />
                ))}
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <AnalyticsWidgetSummary
              title="Yayınladığım Paketler"
              percent={12.5}
              total={myAssets.length}
              color="primary"
              icon={<img alt="Paketlerim" src="/assets/icons/glass/ic-glass-bag.svg" />}
              chart={{
                categories: activePeriod.categories,
                series: [1, Math.max(1, myAssets.length - 1), myAssets.length, myAssets.length],
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <AnalyticsWidgetSummary
              title={`Ürünlerimin İndirmesi (${activePeriod.label})`}
              percent={activePeriod.percentDelta}
              total={periodDownloads}
              color="warning"
              icon={<img alt="İndirmelerim" src="/assets/icons/glass/ic-glass-buy.svg" />}
              chart={{
                categories: activePeriod.categories,
                series: [
                  Math.round(periodDownloads * 0.4),
                  Math.round(periodDownloads * 0.65),
                  Math.round(periodDownloads * 0.85),
                  periodDownloads,
                ],
              }}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 4 }}>
            <AnalyticsWidgetSummary
              title="Ortalama Dosya Boyutu (MB)"
              percent={4.1}
              total={avgSizeMb}
              color="secondary"
              icon={<img alt="Boyut" src="/assets/icons/glass/ic-glass-users.svg" />}
              chart={{
                categories: activePeriod.categories,
                series: [avgSizeMb, avgSizeMb, avgSizeMb, avgSizeMb],
              }}
            />
          </Grid>

          {myAssets.length === 0 ? (
            <Grid size={{ xs: 12 }}>
              <Card sx={{ p: 5, textAlign: 'center' }}>
                <Typography variant="body1" color="text.secondary">
                  Grafiklerin oluşması için en az bir paket paylaşmalısın.
                </Typography>
              </Card>
            </Grid>
          ) : (
            <>
              <Grid size={{ xs: 12, md: 6 }}>
                <AnalyticsCurrentVisits
                  title={
                    pieFilter.length === 1
                      ? `${ASSET_CATEGORY_LABELS[pieFilter[0]]} Alt Kategori Dağılımı`
                      : 'Ürünlerimin Tür Dağılımı'
                  }
                  subheader={`Seçim: ${formatSelectedCategoriesLabel(pieFilter)}`}
                  action={
                    <ChartCategoryFilter
                      selected={pieFilter}
                      availableCategories={myAvailableCategories}
                      onChange={setPieFilter}
                    />
                  }
                  chart={{
                    colors: CHART_PALETTE_4,
                    series: myCategoryDistribution,
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <AnalyticsCurrentVisits
                  title="Lisans Tipine Göre Dağılım"
                  subheader={`Seçim: ${formatSelectedCategoriesLabel(licenseFilter)}`}
                  action={
                    <ChartCategoryFilter
                      selected={licenseFilter}
                      availableCategories={myAvailableCategories}
                      onChange={setLicenseFilter}
                    />
                  }
                  chart={{
                    colors: CHART_PALETTE_3,
                    series: myLicenseDistribution,
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <AnalyticsConversionRates
                  title="Ürünlerimin İndirme Performansı"
                  subheader={`Seçim: ${formatSelectedCategoriesLabel(barFilter)} • ${activePeriod.label}`}
                  action={
                    <ChartCategoryFilter
                      selected={barFilter}
                      availableCategories={myAvailableCategories}
                      onChange={setBarFilter}
                    />
                  }
                  chart={myAssetDownloadsBar}
                />
              </Grid>
            </>
          )}
        </Grid>
      )}

      {tab === 2 && (
        <Card sx={{ p: { xs: 3, md: 4 }, maxWidth: 820 }}>
          <Typography variant="h5" sx={{ mb: 0.5 }}>
            Yeni Paket Paylaş
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Paylaştığın paket doğrudan <strong>{user.name}</strong> profiline bağlanır ve
            kütüphanede yayına alınır.
          </Typography>

          <Box component="form" onSubmit={handlePublishAsset}>
            <Stack spacing={2.5}>
              <TextField
                fullWidth
                label="Paket Başlığı"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
              />

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel id="pub-cat-label">Kategori</InputLabel>
                    <Select
                      labelId="pub-cat-label"
                      label="Kategori"
                      value={category}
                      onChange={(event) => {
                        const nextCat = event.target.value as AssetCategory;
                        setCategory(nextCat);
                        const firstSub =
                          ASSET_CATEGORY_TREE.find((c) => c.key === nextCat)?.subCategories[0]
                            ?.key ?? '';
                        setSubCategory(firstSub);
                      }}
                    >
                      <MenuItem value="3d-models">3D</MenuItem>
                      <MenuItem value="2d-ui">2D</MenuItem>
                      <MenuItem value="audio">Sounds</MenuItem>
                      <MenuItem value="vfx-shaders">VFX</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel id="pub-sub-label">Alt Kategori</InputLabel>
                    <Select
                      labelId="pub-sub-label"
                      label="Alt Kategori"
                      value={subCategory}
                      onChange={(event) => setSubCategory(event.target.value)}
                    >
                      {subCategoryOptions.map((sub) => (
                        <MenuItem key={sub.key} value={sub.key}>
                          {sub.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    fullWidth
                    type="number"
                    label="Fiyat (TL)"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <FormControl fullWidth>
                    <InputLabel id="pub-lic-label">Lisans</InputLabel>
                    <Select
                      labelId="pub-lic-label"
                      label="Lisans"
                      value={licenseType}
                      onChange={(event) => setLicenseType(event.target.value as LicenseType)}
                    >
                      <MenuItem value="Açık Kaynak">Açık Kaynak</MenuItem>
                      <MenuItem value="Standart">Standart</MenuItem>
                      <MenuItem value="Ticari">Ticari</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <AssetFileUploader files={uploadedFiles} onChange={setUploadedFiles} />

              <TextField
                fullWidth
                label="Kısa Açıklama"
                value={shortDescription}
                onChange={(event) => setShortDescription(event.target.value)}
                required
              />

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Detaylı Açıklama"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />

              <TextField
                fullWidth
                multiline
                rows={3}
                label="Öne Çıkan Özellikler"
                placeholder="Her satıra bir özellik yazabilirsiniz"
                value={featuresText}
                onChange={(event) => setFeaturesText(event.target.value)}
              />

              <Stack spacing={1.5}>
                <TextField
                  fullWidth
                  label="Kapak Görseli URL"
                  value={thumbnailUrl}
                  onChange={(event) => setThumbnailUrl(event.target.value)}
                />

                <Stack direction="row" spacing={1.5}>
                  <Button
                    component="label"
                    variant="outlined"
                    startIcon={<Iconify icon="solar:gallery-bold" width={16} />}
                  >
                    Kapak Görseli Yükle
                    <input hidden type="file" accept="image/*" onChange={handleThumbnailUpload} />
                  </Button>
                  <Button
                    component="label"
                    variant="outlined"
                    color="inherit"
                    startIcon={<Iconify icon="mingcute:add-line" width={16} />}
                  >
                    Galeri Görseli Ekle ({galleryUrls.length})
                    <input
                      hidden
                      multiple
                      type="file"
                      accept="image/*"
                      onChange={handleGalleryUpload}
                    />
                  </Button>
                </Stack>

                {thumbnailUrl && (
                  <Box
                    component="img"
                    src={thumbnailUrl}
                    alt="Önizleme"
                    sx={{ width: 1, maxHeight: 200, objectFit: 'cover', borderRadius: 1.5 }}
                  />
                )}
              </Stack>

              <Box>
                <Button type="submit" variant="contained" size="large">
                  Paketi Yayınla
                </Button>
              </Box>

              {publishFeedback && (
                <Alert
                  severity="success"
                  action={
                    <Button size="small" color="inherit" onClick={() => handleTabChange(0)}>
                      Ürünlerime Git
                    </Button>
                  }
                >
                  {publishFeedback}
                </Alert>
              )}
            </Stack>
          </Box>
        </Card>
      )}

      <Dialog open={Boolean(deleteTarget)} onClose={handleCancelDeleteMyAsset} maxWidth="xs" fullWidth>
        <DialogTitle>Ürünü Silmeyi Onayla</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body2" color="text.secondary">
            <strong>{deleteTarget?.title}</strong> paketini silmek istediğinizi onaylıyor musunuz?
            Bu işlem geri alınamaz.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={handleCancelDeleteMyAsset}>
            Vazgeç
          </Button>
          <Button variant="contained" color="error" onClick={handleConfirmDeleteMyAsset}>
            Evet, Sil
          </Button>
        </DialogActions>
      </Dialog>
    </DashboardContent>
  );
}
