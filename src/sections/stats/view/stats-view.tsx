import type { AssetItem, AssetCategory, PlatformStats } from 'src/types';

import { useMemo, useState, useEffect } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableRow from '@mui/material/TableRow';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Typography from '@mui/material/Typography';
import CardHeader from '@mui/material/CardHeader';
import TableContainer from '@mui/material/TableContainer';

import { DashboardContent } from 'src/layouts/dashboard';
import { ASSET_CATEGORY_TREE, getSubCategoryLabel, ASSET_CATEGORY_LABELS } from 'src/data';
import { assetService, statsService, contactService, announcementService } from 'src/services';

import { Label } from 'src/components/label';
import {
  ChartCategoryFilter,
  ALL_ASSET_CATEGORIES,
  getAvailableCategories,
  formatSelectedCategoriesLabel,
} from 'src/components/chart-category-filter';

import { AnalyticsCurrentVisits } from 'src/sections/overview/analytics-current-visits';
import { AnalyticsWebsiteVisits } from 'src/sections/overview/analytics-website-visits';
import { AnalyticsWidgetSummary } from 'src/sections/overview/analytics-widget-summary';
import { AnalyticsCurrentSubject } from 'src/sections/overview/analytics-current-subject';
import { AnalyticsConversionRates } from 'src/sections/overview/analytics-conversion-rates';

type PeriodFilter = 'all' | 'yearly' | 'monthly' | 'weekly';

const CHART_PALETTE_4 = ['#1877F2', '#FFD666', '#8E33FF', '#FF5630'];
const CHART_PALETTE_3 = ['#1877F2', '#FFD666', '#8E33FF'];

const PERIOD_OPTIONS: {
  key: PeriodFilter;
  label: string;
  multiplier: number;
  percentDelta: number;
  categories: string[];
}[] = [
  {
    key: 'all',
    label: 'Tümü',
    multiplier: 1,
    percentDelta: 18.4,
    categories: ['2023', '2024', '2025', '2026'],
  },
  {
    key: 'yearly',
    label: 'Yıllık',
    multiplier: 0.78,
    percentDelta: 14.2,
    categories: ['Ç1', 'Ç2', 'Ç3', 'Ç4'],
  },
  {
    key: 'monthly',
    label: 'Aylık',
    multiplier: 0.24,
    percentDelta: 9.6,
    categories: ['H1', 'H2', 'H3', 'H4'],
  },
  {
    key: 'weekly',
    label: 'Haftalık',
    multiplier: 0.08,
    percentDelta: 4.8,
    categories: ['Pzt', 'Çar', 'Cum', 'Paz'],
  },
];

const CATEGORY_SCALE: Record<AssetCategory, number> = {
  '3d-models': 0.38,
  '2d-ui': 0.28,
  audio: 0.19,
  'vfx-shaders': 0.15,
};

function buildSummaryRows(assets: AssetItem[], selected: AssetCategory[]) {
  if (selected.length === 1) {
    const scope = selected[0];
    const scoped = assets.filter((item) => item.category === scope);
    const node = ASSET_CATEGORY_TREE.find((item) => item.key === scope);
    const subKeys = node?.subCategories.map((s) => s.key) ?? [];

    return subKeys
      .map((subKey) => {
        const list = scoped.filter((item) => item.subCategory === subKey);
        const downloads = list.reduce((sum, item) => sum + item.downloadCount, 0);
        const avgSize = list.length
          ? Math.round(list.reduce((sum, item) => sum + item.fileSizeMb, 0) / list.length)
          : 0;
        const freeCount = list.filter((item) => item.price === 0).length;
        const paidCount = list.length - freeCount;
        const avgPrice = list.length
          ? Math.round(list.reduce((sum, item) => sum + item.price, 0) / list.length)
          : 0;

        return {
          key: subKey,
          label: getSubCategoryLabel(scope, subKey),
          count: list.length,
          downloads,
          avgSize,
          freeCount,
          paidCount,
          avgPrice,
        };
      })
      .filter((row) => row.count > 0);
  }

  const targetCategories = selected.length === 0 ? ALL_ASSET_CATEGORIES : selected;

  return targetCategories
    .map((cat) => {
      const list = assets.filter((item) => item.category === cat);
      const downloads = list.reduce((sum, item) => sum + item.downloadCount, 0);
      const avgSize = list.length
        ? Math.round(list.reduce((sum, item) => sum + item.fileSizeMb, 0) / list.length)
        : 0;
      const freeCount = list.filter((item) => item.price === 0).length;
      const paidCount = list.length - freeCount;
      const avgPrice = list.length
        ? Math.round(list.reduce((sum, item) => sum + item.price, 0) / list.length)
        : 0;

      return {
        key: cat,
        label: ASSET_CATEGORY_LABELS[cat],
        count: list.length,
        downloads,
        avgSize,
        freeCount,
        paidCount,
        avgPrice,
      };
    })
    .filter((row) => row.count > 0);
}

type StatsViewProps = {
  title?: string;
  subtitle?: string;
  embedded?: boolean;
};

export function StatsView({
  title = 'Sayılarla ForgePixel',
  subtitle = 'Platform genelindeki dijital varlık dağılımı, indirme trendleri ve kategori karşılaştırmaları.',
  embedded = false,
}: StatsViewProps = {}) {
  const [assets, setAssets] = useState<AssetItem[]>([]);
  const [announcementCount, setAnnouncementCount] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const [baseStats, setBaseStats] = useState<PlatformStats | null>(null);

  const [period, setPeriod] = useState<PeriodFilter>('all');
  const [distType, setDistType] = useState<AssetCategory[]>([]);
  const [trendType, setTrendType] = useState<AssetCategory[]>([]);
  const [publisherType, setPublisherType] = useState<AssetCategory[]>([]);
  const [licenseType, setLicenseType] = useState<AssetCategory[]>([]);
  const [radarType, setRadarType] = useState<AssetCategory[]>([]);
  const [tableType, setTableType] = useState<AssetCategory[]>([]);

  useEffect(() => {
    let active = true;

    async function loadAll() {
      const [assetList, annList, msgList, platformStats] = await Promise.all([
        assetService.getAll(),
        announcementService.getAll(),
        contactService.getAll(),
        statsService.getPlatformStats(),
      ]);

      if (active) {
        setAssets(assetList);
        setAnnouncementCount(annList.length);
        setMessageCount(msgList.length);
        setBaseStats(platformStats);
      }
    }

    loadAll();

    return () => {
      active = false;
    };
  }, []);

  const activePeriod = PERIOD_OPTIONS.find((p) => p.key === period) ?? PERIOD_OPTIONS[0];

  const kpiSummary = useMemo(() => {
    const rawDownloads = assets.reduce((sum, item) => sum + item.downloadCount, 0);
    const rawCreators = new Set(assets.map((item) => item.authorSlug)).size;
    const m = activePeriod.multiplier;

    const totalAssets = Math.max(1, Math.round(assets.length * (period === 'all' ? 1 : Math.min(1, m + 0.35))));
    const totalDownloads = Math.max(10, Math.round(rawDownloads * m));
    const activeCreators = Math.max(1, Math.round(rawCreators * (period === 'all' ? 1 : Math.min(1, m + 0.45))));
    const totalActivity = Math.max(1, Math.round((announcementCount + messageCount) * (period === 'all' ? 1 : Math.min(1, m + 0.3))));

    return {
      totalAssets,
      totalDownloads,
      activeCreators,
      totalActivity,
      assetSpark: [
        Math.max(1, Math.round(totalAssets * 0.6)),
        Math.max(1, Math.round(totalAssets * 0.75)),
        Math.max(1, Math.round(totalAssets * 0.88)),
        totalAssets,
      ],
      downloadSpark: [
        Math.round(totalDownloads * 0.55),
        Math.round(totalDownloads * 0.72),
        Math.round(totalDownloads * 0.86),
        totalDownloads,
      ],
      creatorSpark: [
        Math.max(1, activeCreators - 2),
        Math.max(1, activeCreators - 1),
        activeCreators,
        activeCreators,
      ],
      activitySpark: [
        Math.max(1, Math.round(totalActivity * 0.5)),
        Math.max(1, Math.round(totalActivity * 0.7)),
        Math.max(1, Math.round(totalActivity * 0.85)),
        totalActivity,
      ],
    };
  }, [assets, announcementCount, messageCount, activePeriod, period]);

  const availableCategories = useMemo(() => getAvailableCategories(assets), [assets]);

  const typeDistribution = useMemo(() => {
    if (distType.length === 1) {
      const cat = distType[0];
      const scoped = assets.filter((item) => item.category === cat);
      const node = ASSET_CATEGORY_TREE.find((item) => item.key === cat);
      if (!node) return [];
      return node.subCategories
        .map((sub) => ({
          label: sub.label,
          value: scoped.filter((item) => item.subCategory === sub.key).length,
        }))
        .filter((entry) => entry.value > 0);
    }
    const targetCats = distType.length === 0 ? availableCategories : distType;
    return targetCats
      .map((cat) => ({
        label: ASSET_CATEGORY_LABELS[cat],
        value: assets.filter((item) => item.category === cat).length,
      }))
      .filter((entry) => entry.value > 0);
  }, [assets, distType, availableCategories]);

  const monthlyTrend = useMemo(() => {
    if (!baseStats) return null;
    const scale =
      trendType.length === 0
        ? 1
        : trendType.reduce((sum, cat) => sum + CATEGORY_SCALE[cat], 0);
    return {
      categories: baseStats.monthlyDownloads.categories,
      series: baseStats.monthlyDownloads.series.map((s) => ({
        name: s.name,
        data: s.data.map((val) => Math.round(val * scale)),
      })),
    };
  }, [baseStats, trendType]);

  const publisherComparison = useMemo(() => {
    const scoped =
      publisherType.length === 0
        ? assets
        : assets.filter((item) => publisherType.includes(item.category));
    const map = new Map<string, number>();
    scoped.forEach((item) => {
      map.set(item.authorName, (map.get(item.authorName) ?? 0) + item.downloadCount);
    });
    const sorted = Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
    return {
      categories: sorted.map(([name]) => name),
      series: [{ name: 'Toplam İndirme', data: sorted.map(([, val]) => val) }],
    };
  }, [assets, publisherType]);

  const licenseDistribution = useMemo(() => {
    const scoped =
      licenseType.length === 0
        ? assets
        : assets.filter((item) => licenseType.includes(item.category));
    const licenses: AssetItem['licenseType'][] = ['Ticari', 'Standart', 'Açık Kaynak'];
    return licenses
      .map((lic) => ({
        label: lic,
        value: scoped.filter((item) => item.licenseType === lic).length,
      }))
      .filter((entry) => entry.value > 0);
  }, [assets, licenseType]);

  const tableRows = useMemo(() => buildSummaryRows(assets, tableType), [assets, tableType]);

  const categoryRadar = useMemo(() => {
    const rows = buildSummaryRows(assets, radarType);
    const maxCount = Math.max(1, ...rows.map((r) => r.count));
    const maxDl = Math.max(1, ...rows.map((r) => r.downloads));
    const maxSize = Math.max(1, ...rows.map((r) => r.avgSize));

    return {
      categories: ['Paket', 'İndirme', 'Boyut', 'Ücretsiz', 'Ücretli'],
      series: rows.map((row) => ({
        name: row.label,
        data: [
          Math.round((row.count / maxCount) * 100),
          Math.round((row.downloads / maxDl) * 100),
          Math.round((row.avgSize / maxSize) * 100),
          row.count ? Math.round((row.freeCount / row.count) * 100) : 0,
          row.count ? Math.round((row.paidCount / row.count) * 100) : 0,
        ],
      })),
    };
  }, [assets, radarType]);

  const content = (
    <>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', md: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
            <Typography variant="h4">{title}</Typography>
            <Label color="primary" variant="soft">
              {activePeriod.label}
            </Label>
          </Stack>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
          {PERIOD_OPTIONS.map((opt) => (
            <Chip
              key={opt.key}
              label={opt.label}
              clickable
              color={period === opt.key ? 'primary' : 'default'}
              variant={period === opt.key ? 'filled' : 'outlined'}
              onClick={() => setPeriod(opt.key)}
            />
          ))}
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={`Toplam Asset (${activePeriod.label})`}
            percent={activePeriod.percentDelta}
            total={kpiSummary.totalAssets}
            color="primary"
            icon={<img alt="Toplam Asset" src="/assets/icons/glass/ic-glass-bag.svg" />}
            chart={{
              categories: activePeriod.categories,
              series: kpiSummary.assetSpark,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={`Toplam İndirme (${activePeriod.label})`}
            percent={Number((activePeriod.percentDelta * 1.15).toFixed(1))}
            total={kpiSummary.totalDownloads}
            color="warning"
            icon={<img alt="Toplam İndirme" src="/assets/icons/glass/ic-glass-buy.svg" />}
            chart={{
              categories: activePeriod.categories,
              series: kpiSummary.downloadSpark,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={`Aktif Üretici (${activePeriod.label})`}
            percent={Number((activePeriod.percentDelta * 0.6).toFixed(1))}
            total={kpiSummary.activeCreators}
            color="secondary"
            icon={<img alt="Aktif Üretici" src="/assets/icons/glass/ic-glass-users.svg" />}
            chart={{
              categories: activePeriod.categories,
              series: kpiSummary.creatorSpark,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <AnalyticsWidgetSummary
            title={`Duyuru & Mesaj (${activePeriod.label})`}
            percent={Number((activePeriod.percentDelta * 0.45).toFixed(1))}
            total={kpiSummary.totalActivity}
            color="error"
            icon={<img alt="Duyuru ve Mesaj" src="/assets/icons/glass/ic-glass-message.svg" />}
            chart={{
              categories: activePeriod.categories,
              series: kpiSummary.activitySpark,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AnalyticsCurrentVisits
            title={
              distType.length === 1
                ? `${ASSET_CATEGORY_LABELS[distType[0]]} Alt Kategori Dağılımı`
                : 'Asset Türüne Göre Dağılım'
            }
            subheader={`Seçim: ${formatSelectedCategoriesLabel(distType)}`}
            action={
              <ChartCategoryFilter
                selected={distType}
                availableCategories={availableCategories}
                onChange={setDistType}
              />
            }
            chart={{
              colors: CHART_PALETTE_4,
              series: typeDistribution,
            }}
          />
        </Grid>

        {monthlyTrend && (
          <Grid size={{ xs: 12, md: 6, lg: 8 }}>
            <AnalyticsWebsiteVisits
              title="Aylık İndirme Trendi"
              subheader={`Ücretsiz ve ticari indirme eğilimi (${formatSelectedCategoriesLabel(trendType)})`}
              action={
                <ChartCategoryFilter
                  selected={trendType}
                  availableCategories={availableCategories}
                  onChange={setTrendType}
                />
              }
              chart={monthlyTrend}
            />
          </Grid>
        )}

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <AnalyticsConversionRates
            title="Üretici Bazlı İndirme Sıralaması"
            subheader={`Seçim: ${formatSelectedCategoriesLabel(publisherType)}`}
            action={
              <ChartCategoryFilter
                selected={publisherType}
                availableCategories={availableCategories}
                onChange={setPublisherType}
              />
            }
            chart={publisherComparison}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AnalyticsCurrentVisits
            title="Lisans Tipine Göre Dağılım"
            subheader={`Seçim: ${formatSelectedCategoriesLabel(licenseType)}`}
            action={
              <ChartCategoryFilter
                selected={licenseType}
                availableCategories={availableCategories}
                onChange={setLicenseType}
              />
            }
            chart={{
              colors: CHART_PALETTE_3,
              series: licenseDistribution,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 5 }}>
          <AnalyticsCurrentSubject
            title="Teknik Profil Karşılaştırması"
            subheader={`Seçim: ${formatSelectedCategoriesLabel(radarType)}`}
            action={
              <ChartCategoryFilter
                selected={radarType}
                availableCategories={availableCategories}
                onChange={setRadarType}
              />
            }
            chart={{
              colors: CHART_PALETTE_4,
              ...categoryRadar,
            }}
          />
        </Grid>

        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ height: 1 }}>
            <CardHeader
              title="Detaylı Özet Tablosu"
              subheader={`Seçim: ${formatSelectedCategoriesLabel(tableType)}`}
              action={
                <ChartCategoryFilter
                  selected={tableType}
                  availableCategories={availableCategories}
                  onChange={setTableType}
                />
              }
            />
            <TableContainer sx={{ p: 2 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>{tableType.length === 1 ? 'Alt Kategori' : 'Tür'}</TableCell>
                    <TableCell align="right">Paket</TableCell>
                    <TableCell align="right">İndirme</TableCell>
                    <TableCell align="right">Ort. Boyut</TableCell>
                    <TableCell align="right">Ücretsiz / Ücretli</TableCell>
                    <TableCell align="right">Ort. Fiyat</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tableRows.map((row) => (
                    <TableRow key={row.key} hover>
                      <TableCell>
                        <Typography variant="subtitle2">{row.label}</Typography>
                      </TableCell>
                      <TableCell align="right">{row.count}</TableCell>
                      <TableCell align="right">
                        {row.downloads.toLocaleString('tr-TR')}
                      </TableCell>
                      <TableCell align="right">{row.avgSize} MB</TableCell>
                      <TableCell align="right">
                        <Label color="success" variant="soft" sx={{ mr: 0.5 }}>
                          {row.freeCount}
                        </Label>
                        <Label color="warning" variant="soft">
                          {row.paidCount}
                        </Label>
                      </TableCell>
                      <TableCell align="right">
                        {row.avgPrice === 0 ? 'Ücretsiz' : `${row.avgPrice} TL`}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>
      </Grid>
    </>
  );

  if (embedded) {
    return content;
  }

  return <DashboardContent maxWidth="xl">{content}</DashboardContent>;
}
