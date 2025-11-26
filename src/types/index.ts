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
}

export interface FilterState {
  timeRange: '7d' | '30d' | '90d';
  regions: string[];
  minRevenue: number;
}

export interface DistributionData {
  name: string;
  value: number;
  color: string;
}

export interface GeoData {
  region: string;
  value: number;
}
