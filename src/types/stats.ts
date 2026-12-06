export interface PlatformSummaryMetric {
  id: string;
  title: string;
  total: number;
  percent: number;
  color: 'primary' | 'secondary' | 'warning' | 'error';
  iconPath: string;
  categories: string[];
  series: number[];
}

export interface PlatformStats {
  summaryMetrics: PlatformSummaryMetric[];
  categoryDistribution: { label: string; value: number }[];
  monthlyDownloads: {
    categories: string[];
    series: { name: string; data: number[] }[];
  };
  engineAdoption: {
    categories: string[];
    series: { name: string; data: number[] }[];
  };
  qualityMetrics: {
    categories: string[];
    series: { name: string; data: number[] }[];
  };
}
