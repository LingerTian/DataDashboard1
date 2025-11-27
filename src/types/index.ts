export interface MetricData {
  id: string;
  label: string;
  value: number;
  change: string;
  changeType: 'increase' | 'decrease';
  icon: string;
}

export interface TimeSeriesData {
  date: string;
  users: number;
  revenue: number;
  orders: number;
}

export interface DetailedData {
  id: number;
  date: string;
  region: string;
  users: number;
  revenue: number;
  orders: number;
  lastUpdated?: number;
}

export interface FilterState {
  timeRange: '7d' | '30d' | '90d' | 'custom';
  regions: string[];
  minRevenue: number;
  startDate?: string;
  endDate?: string;
}

export interface DistributionData {
  name: string;
  value: number;
  color: string;
}

export interface GeoHeatmapData {
  name: string;
  value: number;
  coordinates: [number, number];
}

export interface ColumnConfig {
  id: string;
  label: string;
  visible: boolean;
}

export interface FilterHistoryItem {
  id: string;
  name: string;
  filters: FilterState;
  createdAt: number;
}

export interface CustomMetric {
  id: string;
  name: string;
  metrics: string[];
  formula: string;
}

export interface DashboardLayoutItem {
  id: string;
  type: 'metric' | 'chart' | 'table' | 'heatmap';
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface ComparisonData {
  current: TimeSeriesData[];
  previous: TimeSeriesData[];
}
