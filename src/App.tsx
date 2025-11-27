import React, { useEffect } from 'react';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import LineChart from './components/LineChart';
import DataTable from './components/DataTable';
import PieChart from './components/PieChart';
import HeatMap from './components/HeatMap';
import FilterPanel from './components/FilterPanel';
import { useDashboardStore } from './store/useDashboardStore';
import type { FilterState } from './types';

const App: React.FC = () => {
  const {
    metrics,
    timeSeriesData,
    detailedData,
    distributionData,
    filters,
    theme,
    setTimeRange,
    toggleRegion,
    setMinRevenue,
    updateMetrics,
    updateTimeSeriesData,
    updateDistributionData,
    toggleTheme,
  } = useDashboardStore();

  // 实时更新数据
  useEffect(() => {
    const interval = setInterval(() => {
      updateMetrics();
      updateTimeSeriesData();
      updateDistributionData();
    }, 5000); // 每5秒更新一次

    return () => clearInterval(interval);
  }, [updateMetrics, updateTimeSeriesData, updateDistributionData]);

  // 筛选处理函数
  const handleFilterChange = (newFilters: FilterState) => {
    setTimeRange(newFilters.timeRange);
    // 更新区域筛选
    newFilters.regions.forEach(region => {
      if (!filters.regions.includes(region)) {
        toggleRegion(region);
      }
    });
    filters.regions.forEach(region => {
      if (!newFilters.regions.includes(region)) {
        toggleRegion(region);
      }
    });
    // 更新最低收入
    setMinRevenue(newFilters.minRevenue);
  };

  // 应用筛选条件
  const filteredData = detailedData.filter((item) => {
    const matchesRegion = filters.regions.length === 0 || filters.regions.includes(item.region);
    const matchesRevenue = item.revenue >= filters.minRevenue;
    return matchesRegion && matchesRevenue;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header theme={theme} onThemeToggle={toggleTheme} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <FilterPanel filters={filters} onFilterChange={handleFilterChange} />
        
        {/* 指标卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {metrics.map((metric) => (
            <MetricCard key={metric.id} metric={metric} />
          ))}
        </div>
        
        {/* 图表区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <LineChart data={timeSeriesData} />
          </div>
          <div>
            <PieChart data={distributionData} />
          </div>
        </div>
        
        {/* 热力图区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-3">
            <HeatMap data={distributionData} />
          </div>
        </div>
        
        {/* 数据表格 */}
        <div>
          <DataTable data={filteredData} />
        </div>
      </main>
    </div>
  );
};

export default App;
