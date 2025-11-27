import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MetricData, TimeSeriesData, DetailedData, FilterState, DistributionData, ColumnConfig, FilterHistoryItem, CustomMetric, DashboardLayoutItem, ComparisonData } from '../types';
import { metrics, generateTimeSeriesData, detailedData, distributionData, geoHeatmapData } from '../data/mockData';

interface DashboardStore {
  metrics: MetricData[];
  timeSeriesData: TimeSeriesData[];
  detailedData: DetailedData[];
  distributionData: DistributionData[];
  geoHeatmapData: any[];
  filters: FilterState;
  theme: 'light' | 'dark';
  columnConfig: ColumnConfig[];
  filterHistory: FilterHistoryItem[];
  customMetrics: CustomMetric[];
  dashboardLayout: DashboardLayoutItem[];
  comparisonData: ComparisonData | null;
  highlightedRows: Set<number>;
  
  setTimeRange: (range: FilterState['timeRange']) => void;
  setCustomDateRange: (startDate: string, endDate: string) => void;
  toggleRegion: (region: string) => void;
  setMinRevenue: (value: number) => void;
  updateMetrics: () => void;
  updateTimeSeriesData: () => void;
  updateDistributionData: () => void;
  updateDetailedData: () => void;
  toggleTheme: () => void;
  toggleColumnVisibility: (columnId: string) => void;
  saveFilter: (name: string) => void;
  applyFilter: (filterId: string) => void;
  deleteFilter: (filterId: string) => void;
  addCustomMetric: (metric: CustomMetric) => void;
  deleteCustomMetric: (metricId: string) => void;
  updateDashboardLayout: (layout: DashboardLayoutItem[]) => void;
  setComparisonData: (data: ComparisonData | null) => void;
  highlightRow: (rowId: number) => void;
  clearHighlightedRows: () => void;
  exportData: () => DetailedData[];
}

const initialFilters: FilterState = {
  timeRange: '30d',
  regions: [],
  minRevenue: 0,
};

const initialColumnConfig: ColumnConfig[] = [
  { id: 'date', label: '日期', visible: true },
  { id: 'region', label: '地区', visible: true },
  { id: 'users', label: '用户数', visible: true },
  { id: 'revenue', label: '收入', visible: true },
  { id: 'orders', label: '订单数量', visible: true },
];

const initialDashboardLayout: DashboardLayoutItem[] = [
  { id: 'metrics', type: 'metric', position: { x: 0, y: 0 }, size: { width: 12, height: 4 } },
  { id: 'line-chart', type: 'chart', position: { x: 0, y: 4 }, size: { width: 8, height: 6 } },
  { id: 'pie-chart', type: 'chart', position: { x: 8, y: 4 }, size: { width: 4, height: 6 } },
  { id: 'heatmap', type: 'heatmap', position: { x: 0, y: 10 }, size: { width: 12, height: 8 } },
  { id: 'table', type: 'table', position: { x: 0, y: 18 }, size: { width: 12, height: 10 } },
];

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set, get) => ({
      metrics,
      timeSeriesData: generateTimeSeriesData(30),
      detailedData,
      distributionData,
      geoHeatmapData: geoHeatmapData,
      filters: initialFilters,
      theme: 'light',
      columnConfig: initialColumnConfig,
      filterHistory: [],
      customMetrics: [],
      dashboardLayout: initialDashboardLayout,
      comparisonData: null,
      highlightedRows: new Set(),

      setTimeRange: (range) => {
        set({ filters: { ...get().filters, timeRange: range } });
        if (range !== 'custom') {
          const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
          set({ timeSeriesData: generateTimeSeriesData(days) });
        }
      },

      setCustomDateRange: (startDate, endDate) => {
        set({ 
          filters: { 
            ...get().filters, 
            timeRange: 'custom',
            startDate,
            endDate
          } 
        });
        // 这里可以根据实际需求生成自定义时间范围的数据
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

      updateDetailedData: () => {
        set((state) => {
          const updatedData = state.detailedData.map((item, index) => {
            // 随机更新一些数据行
            if (Math.random() < 0.1) {
              const change = (Math.random() - 0.5) * 10;
              const newItem = {
                ...item,
                users: Math.floor(item.users * (1 + change / 100)),
                revenue: Math.floor(item.revenue * (1 + change / 100)),
                orders: Math.floor(item.orders * (1 + change / 100)),
                lastUpdated: Date.now(),
              };
              // 高亮更新的行
              set((prevState) => {
                const newHighlighted = new Set(prevState.highlightedRows);
                newHighlighted.add(newItem.id);
                return { highlightedRows: newHighlighted };
              });
              // 3秒后移除高亮
              setTimeout(() => {
                set((prevState) => {
                  const newHighlighted = new Set(prevState.highlightedRows);
                  newHighlighted.delete(newItem.id);
                  return { highlightedRows: newHighlighted };
                });
              }, 3000);
              return newItem;
            }
            return item;
          });
          return { detailedData: updatedData };
        });
      },

      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          document.documentElement.classList.toggle('dark', newTheme === 'dark');
          return { theme: newTheme };
        });
      },

      toggleColumnVisibility: (columnId) => {
        set((state) => {
          const updatedColumns = state.columnConfig.map((column) => 
            column.id === columnId ? { ...column, visible: !column.visible } : column
          );
          return { columnConfig: updatedColumns };
        });
      },

      saveFilter: (name) => {
        set((state) => {
          const newFilter: FilterHistoryItem = {
            id: Date.now().toString(),
            name,
            filters: { ...state.filters },
            createdAt: Date.now(),
          };
          return { filterHistory: [...state.filterHistory, newFilter] };
        });
      },

      applyFilter: (filterId) => {
        set((state) => {
          const filter = state.filterHistory.find((f) => f.id === filterId);
          if (filter) {
            return { filters: { ...filter.filters } };
          }
          return state;
        });
      },

      deleteFilter: (filterId) => {
        set((state) => {
          const updatedHistory = state.filterHistory.filter((f) => f.id !== filterId);
          return { filterHistory: updatedHistory };
        });
      },

      addCustomMetric: (metric) => {
        set((state) => {
          return { customMetrics: [...state.customMetrics, metric] };
        });
      },

      deleteCustomMetric: (metricId) => {
        set((state) => {
          const updatedMetrics = state.customMetrics.filter((m) => m.id !== metricId);
          return { customMetrics: updatedMetrics };
        });
      },

      updateDashboardLayout: (layout) => {
        set({ dashboardLayout: layout });
      },

      setComparisonData: (data) => {
        set({ comparisonData: data });
      },

      highlightRow: (rowId) => {
        set((state) => {
          const newHighlighted = new Set(state.highlightedRows);
          newHighlighted.add(rowId);
          return { highlightedRows: newHighlighted };
        });
      },

      clearHighlightedRows: () => {
        set({ highlightedRows: new Set() });
      },

      exportData: () => {
        return get().detailedData;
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
