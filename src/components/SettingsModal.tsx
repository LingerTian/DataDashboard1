import React from 'react';
import { X } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMetrics: string[];
  onMetricsChange: (metrics: string[]) => void;
}

const availableMetrics = [
  { id: 'totalRevenue', label: '总收入', description: '显示总收入指标' },
  { id: 'activeUsers', label: '活跃用户', description: '显示活跃用户指标' },
  { id: 'conversionRate', label: '转化率', description: '显示转化率指标' },
  { id: 'avgOrderValue', label: '客单价', description: '显示客单价指标' },
];

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, selectedMetrics, onMetricsChange }) => {
  if (!isOpen) return null;

  const handleMetricToggle = (metricId: string) => {
    let newSelectedMetrics;
    if (selectedMetrics.includes(metricId)) {
      newSelectedMetrics = selectedMetrics.filter(id => id !== metricId);
    } else {
      newSelectedMetrics = [...selectedMetrics, metricId];
    }
    onMetricsChange(newSelectedMetrics);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">设置</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="关闭"
          >
            <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">显示指标</h3>
          <div className="space-y-3">
            {availableMetrics.map(metric => (
              <div key={metric.id} className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">{metric.label}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{metric.description}</div>
                </div>
                <button
                  onClick={() => handleMetricToggle(metric.id)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    selectedMetrics.includes(metric.id)
                      ? 'bg-blue-600'
                      : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      selectedMetrics.includes(metric.id) ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
