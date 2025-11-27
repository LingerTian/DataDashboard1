import React, { useState } from 'react';
import TimeRangeSelector from './TimeRangeSelector';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Clock, Save, Trash2, History } from 'lucide-react';
import type { FilterState, FilterHistoryItem } from '../types';

interface FilterPanelProps {
  filters: FilterState;
  filterHistory: FilterHistoryItem[];
  onFilterChange: (filters: FilterState) => void;
  onSaveFilter: (name: string) => void;
  onApplyFilter: (filterId: string) => void;
  onDeleteFilter: (filterId: string) => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, filterHistory, onFilterChange, onSaveFilter, onApplyFilter, onDeleteFilter }) => {
  const regions = ['华北', '华东', '华南', '西南', '西北'];
  const [showCustomDateRange, setShowCustomDateRange] = useState(filters.timeRange === 'custom');
  const [startDate, setStartDate] = useState<Date | null>(filters.startDate ? new Date(filters.startDate) : null);
  const [endDate, setEndDate] = useState<Date | null>(filters.endDate ? new Date(filters.endDate) : null);
  const [saveFilterName, setSaveFilterName] = useState('');
  const [showFilterHistory, setShowFilterHistory] = useState(false);

  const handleTimeRangeChange = (range: FilterState['timeRange']) => {
    setShowCustomDateRange(range === 'custom');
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

  const handleCustomDateChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
    if (start && end) {
      onFilterChange({ 
        ...filters, 
        timeRange: 'custom',
        startDate: start.toISOString().split('T')[0],
        endDate: end.toISOString().split('T')[0]
      });
    }
  };

  const handleSaveFilter = () => {
    if (saveFilterName.trim()) {
      onSaveFilter(saveFilterName.trim());
      setSaveFilterName('');
    }
  };

  const handleApplyFilter = (filterId: string) => {
    onApplyFilter(filterId);
    setShowFilterHistory(false);
  };

  const handleDeleteFilter = (filterId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onDeleteFilter(filterId);
  };

  return (
    <div className="card mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">筛选条件</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowFilterHistory(!showFilterHistory)}
            className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <History size={16} />
            <span>筛选历史</span>
          </button>
        </div>
      </div>

      {/* 筛选历史记录 */}
      {showFilterHistory && filterHistory.length > 0 && (
        <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">最近使用的筛选</h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {filterHistory.map((filter) => (
              <div
                key={filter.id}
                onClick={() => handleApplyFilter(filter.id)}
                className="flex items-center justify-between p-2 bg-white dark:bg-gray-700 rounded cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
              >
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{filter.name}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(filter.createdAt).toLocaleString()}
                  </div>
                </div>
                <button
                  onClick={(e) => handleDeleteFilter(filter.id, e)}
                  className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">时间范围</label>
          <TimeRangeSelector
            selectedRange={filters.timeRange}
            onSelectRange={handleTimeRangeChange}
          />
          {showCustomDateRange && (
            <div className="mt-2">
              <DatePicker
                selectsRange
                startDate={startDate}
                endDate={endDate}
                onChange={handleCustomDateChange}
                placeholderText="选择日期范围"
                className="input w-full"
                dateFormat="yyyy-MM-dd"
              />
            </div>
          )}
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

      {/* 保存筛选条件 */}
      <div className="mt-4 flex items-center space-x-2">
        <input
          type="text"
          value={saveFilterName}
          onChange={(e) => setSaveFilterName(e.target.value)}
          placeholder="保存当前筛选条件..."
          className="input flex-1"
        />
        <button
          onClick={handleSaveFilter}
          disabled={!saveFilterName.trim()}
          className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          <Save size={16} />
          <span>保存</span>
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
