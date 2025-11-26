import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MetricData, TimeSeriesData, DetailedData, FilterState, DistributionData, GeoData } from '../types';
import { metrics, generateTimeSeriesData, detailedData, distributionData, generateGeoData } from '../data/mockData';



interface DashboardStore {
  metrics: MetricData[];
  timeSeriesData: TimeSeriesData[];
  detailedData: DetailedData[];
  distributionData: DistributionData[];
  geoData: GeoData[];
  filters: FilterState;
  theme: 'light' | 'dark';
  
  setTimeRange: (range: FilterState['timeRange']) => void;
  toggleRegion: (region: string) => void;
  setMinRevenue: (value: number) => void;
  updateMetrics: () => void;
  updateTimeSeriesData: () => void;
  updateDistributionData: () => void;
  updateGeoData: () => void;
  toggleTheme: () => void;
}

const initialFilters: FilterState = {
  timeRange: '30d',
  regions: [],
  minRevenue: 0,
};

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set, get) => ({
      metrics,
      timeSeriesData: generateTimeSeriesData(30),
      detailedData,
      distributionData,
      geoData: generateGeoData(),
      filters: initialFilters,
      theme: 'light',

      setTimeRange: (range) => {
        set({ filters: { ...get().filters, timeRange: range } });
        const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
        set({ timeSeriesData: generateTimeSeriesData(days) });
      },

      toggleRegion: (region) => {
        const currentRegions = get().filters.regions;
        const newRegions = currentRegions.includes(region)
          ? currentRegions.filter((r) => r !== region)
          : [...currentRegions, region];
        set({ filters: { ...get().filters, regions: newRegions } });
      },

      setMinRevenue: (value) => {
        set({ filters: { ...get().filters, minRevenue: value } });
      },

      updateMetrics: () => {
        set((state) => {
          const newMetrics = state.metrics.map((metric) => {
            const change = (Math.random() - 0.5) * 20;
            const newChangeType = change > 0 ? 'increase' : 'decrease';
            return {
              ...metric,
              value: Math.floor(metric.value * (1 + change / 100)),
              change: Math.abs(change).toFixed(1),
              changeType: newChangeType as 'increase' | 'decrease',
            };
          });
          return { metrics: newMetrics };
        });
      },

      updateTimeSeriesData: () => {
        set((state) => {
          const days = state.filters.timeRange === '7d' ? 7 : state.filters.timeRange === '30d' ? 30 : 90;
          return { timeSeriesData: generateTimeSeriesData(days) };
        });
      },

      updateDistributionData: () => {
        set((state) => {
          const newDistribution = state.distributionData.map((item) => {
            const change = (Math.random() - 0.5) * 10;
            const newValue = Math.max(1, Math.min(100, item.value + change));
            return { ...item, value: Math.round(newValue) };
          });
          // 确保总和接近100
          const total = newDistribution.reduce((sum, item) => sum + item.value, 0);
          const adjusted = newDistribution.map((item) => ({
            ...item,
            value: Math.round((item.value / total) * 100)
          }));
          return { distributionData: adjusted };
        });
      },

      updateGeoData: () => {
        set({ geoData: generateGeoData() });
      },

      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          document.documentElement.classList.toggle('dark', newTheme === 'dark');
          return { theme: newTheme };
        });
      },
    }),
    {
      name: 'dashboard-storage',
      onRehydrateStorage: () => (state) => {
        if (state?.theme === 'dark') {
          document.documentElement.classList.add('dark');
        }
      },
    }
  )
);
