import type { PlatformStats } from 'src/types';

import { useState, useEffect } from 'react';

import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { statsService } from 'src/services';
import { DashboardContent } from 'src/layouts/dashboard';

import { AnalyticsCurrentVisits } from 'src/sections/overview/analytics-current-visits';
import { AnalyticsWebsiteVisits } from 'src/sections/overview/analytics-website-visits';
import { AnalyticsWidgetSummary } from 'src/sections/overview/analytics-widget-summary';
import { AnalyticsCurrentSubject } from 'src/sections/overview/analytics-current-subject';
import { AnalyticsConversionRates } from 'src/sections/overview/analytics-conversion-rates';

export function StatsView() {
  const [stats, setStats] = useState<PlatformStats | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStats() {
      const data = await statsService.getPlatformStats();
      if (active) {
        setStats(data);
      }
    }

    loadStats();

    return () => {
      active = false;
    };
  }, []);

  if (!stats) {
    return (
      <DashboardContent maxWidth="xl">
        <Typography variant="body1">İstatistikler yükleniyor...</Typography>
      </DashboardContent>
    );
  }

  return (
    <DashboardContent maxWidth="xl">
      <Stack spacing={1} sx={{ mb: { xs: 3, md: 4 } }}>
        <Typography variant="h4">Ekosistem İstatistikleri</Typography>
        <Typography variant="body2" color="text.secondary">
          ForgePixel üzerindeki dijital varlık dağılımı, aylık indirme hacmi, oyun motoru
          uyumluluğu ve kalite metrikleri.
        </Typography>
      </Stack>

      <Grid container spacing={3}>
        {stats.summaryMetrics.map((metric) => (
          <Grid key={metric.id} size={{ xs: 12, sm: 6, md: 3 }}>
            <AnalyticsWidgetSummary
              title={metric.title}
              percent={metric.percent}
              total={metric.total}
              color={metric.color}
              icon={<img alt={metric.title} src={metric.iconPath} />}
              chart={{
                categories: metric.categories,
                series: metric.series,
              }}
            />
          </Grid>
        ))}

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AnalyticsCurrentVisits
            title="Kategori Bazlı Asset Dağılımı"
            chart={{ series: stats.categoryDistribution }}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <AnalyticsWebsiteVisits
            title="Aylık İndirme Hacmi"
            subheader="Geçen yıla göre (+21.5%) artış"
            chart={stats.monthlyDownloads}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 8 }}>
          <AnalyticsConversionRates
            title="Oyun Motoru Uyumluluk Karşılaştırması"
            subheader="2025 vs 2026 yayınlanan paket sayıları"
            chart={stats.engineAdoption}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <AnalyticsCurrentSubject
            title="Kategori Kalite Değerlendirmesi"
            chart={stats.qualityMetrics}
          />
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
