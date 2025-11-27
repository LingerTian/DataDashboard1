import React from 'react';
import TimeRangeSelector from './TimeRangeSelector';
import type { FilterState } from '../types';

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange }) => {
  
  const regions = ['华北', '华东', '华南', '西南', '西北'];

  const handleTimeRangeChange = (range: FilterState['timeRange']) => {
    onFilterChange({ ...filters, timeRange: range });
  };

 const handleRegionToggle = (region: string) => {
    const newRegions = filters.regions.includes(region)
      ? filters.regions.filter((r) => r !== region)
      : [...filters.regions, region];
    onFilterChange({ ...filters, regions: newRegions });
  };

 const handleMinRevenueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filters, minRevenue: parseInt(e.target.value) || 0 });
  };

  return (
    <div className="card mb-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">筛选条件</h2>
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">时间范围</label>
          <TimeRangeSelector
            selectedRange={filters.timeRange}
            onSelectRange={handleTimeRangeChange}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">地区</label>
          <div className="flex flex-wrap gap-2">
            {regions.map((region) => (
              <button
                key={region}
                onClick={() => handleRegionToggle(region)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  filters.regions.includes(region)
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">最低收入</label>
          <input
            type="number"
            value={filters.minRevenue || ''}
            onChange={handleMinRevenueChange}
            placeholder="输入最低收入"
            className="input w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
