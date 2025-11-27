import React, { useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import MetricCard from './components/MetricCard';
import LineChart from './components/LineChart';
import DataTable from './components/DataTable';
import PieChart from './components/PieChart';
import FilterPanel from './components/FilterPanel';
import GeoHeatmap from './components/GeoHeatmap';
import { useDashboardStore } from './store/useDashboardStore';
import type { FilterState } from './types';

const App: React.FC = () => {
  const {
    metrics,
    timeSeriesData,
    detailedData,
    distributionData,
    geoHeatmapData,
    filters,
    theme,
    columnConfig,
    filterHistory,
    highlightedRows,
    setTimeRange,
    setCustomDateRange,
    toggleRegion,
    setMinRevenue,
    updateMetrics,
    updateTimeSeriesData,
    updateDistributionData,
    updateDetailedData,
    toggleTheme,
    toggleColumnVisibility,
    saveFilter,
    applyFilter,
    deleteFilter,
    exportData,
  } = useDashboardStore();

  // 实时更新数据
  useEffect(() => {
    const interval = setInterval(() => {
      updateMetrics();
      updateTimeSeriesData();
      updateDistributionData();
      updateDetailedData();
    }, 5000); // 每5秒更新一次

    return () => clearInterval(interval);
  }, [updateMetrics, updateTimeSeriesData, updateDistributionData, updateDetailedData]);

  // 筛选处理函数
  const handleFilterChange = (newFilters: FilterState) => {
    setTimeRange(newFilters.timeRange);
    if (newFilters.timeRange === 'custom' && newFilters.startDate && newFilters.endDate) {
      setCustomDateRange(newFilters.startDate, newFilters.endDate);
    }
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

  // 地理热力图点击事件处理
  const handleHeatmapClick = (data: any) => {
    console.log('热力图点击:', data);
    // 这里可以实现数据下钻功能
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
        <FilterPanel 
          filters={filters} 
          filterHistory={filterHistory}
          onFilterChange={handleFilterChange}
          onSaveFilter={saveFilter}
          onApplyFilter={applyFilter}
          onDeleteFilter={deleteFilter}
        />
        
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
        
        {/* 地理热力图 */}
        <div className="mb-6">
          <GeoHeatmap data={geoHeatmapData} onDataClick={handleHeatmapClick} />
        </div>
        
        {/* 数据表格 */}
        <div>
          <DataTable 
            data={filteredData} 
            columnConfig={columnConfig}
            highlightedRows={highlightedRows}
            onToggleColumn={toggleColumnVisibility}
            onExport={exportData}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
