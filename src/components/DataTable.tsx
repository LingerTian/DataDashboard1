import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';
import type { DetailedData } from '../types';

interface DataTableProps {
  data: DetailedData[];
}

interface ColumnConfig {
  key: keyof DetailedData;
  label: string;
  visible: boolean;
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  const [columns, setColumns] = useState<ColumnConfig[]>([
    { key: 'date', label: '日期', visible: true },
    { key: 'region', label: '地区', visible: true },
    { key: 'users', label: '用户数', visible: true },
    { key: 'revenue', label: '收入', visible: true },
    { key: 'orders', label: '订单数量', visible: true },
  ]);

  const [highlightedRowId, setHighlightedRowId] = useState<number | null>(null);

  // 模拟实时数据更新时高亮行
  useEffect(() => {
    const interval = setInterval(() => {
      if (data.length > 0) {
        const randomId = data[Math.floor(Math.random() * data.length)].id;
        setHighlightedRowId(randomId);
        // 2秒后取消高亮
        setTimeout(() => setHighlightedRowId(null), 2000);
      }
    }, 10000); // 每10秒高亮一次

    return () => clearInterval(interval);
  }, [data]);

  const toggleColumnVisibility = (key: keyof DetailedData) => {
    setColumns(prev => prev.map(col => 
      col.key === key ? { ...col, visible: !col.visible } : col
    ));
  };

  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, '详细数据');
    XLSX.writeFile(workbook, '数据看板_详细数据.xlsx');
  };

  const visibleColumns = columns.filter(col => col.visible);

  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const rowData = data[index];
    const isHighlighted = highlightedRowId === rowData.id;

    return (
      <div
        style={style}
        className={`flex border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${isHighlighted ? 'bg-yellow-100 dark:bg-yellow-900/30' : ''}`}
      >
        {visibleColumns.map(col => (
          <div
            key={col.key}
            className="py-3 px-4 text-sm text-gray-900 dark:text-white flex-1"
          >
            {col.key === 'revenue' ? `¥${rowData[col.key].toLocaleString()}` : rowData[col.key].toLocaleString()}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">详细数据列表</h2>
        <div className="flex gap-2">
          {/* 列配置按钮 */}
          <div className="relative">
            <button className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              列配置
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-2 z-10">
              {columns.map(col => (
                <div
                  key={col.key}
                  className="flex items-center justify-between px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <span className="text-sm text-gray-900 dark:text-white">{col.label}</span>
                  <input
                    type="checkbox"
                    checked={col.visible}
                    onChange={() => toggleColumnVisibility(col.key)}
                    className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>
              ))}
            </div>
          </div>
          {/* 导出按钮 */}
          <button
            onClick={exportToExcel}
            className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
          >
            <Download size={16} />
            导出
          </button>
        </div>
      </div>
      <div className="overflow-hidden">
        {/* 表头 */}
        <div className="flex border-b border-gray-200 dark:border-gray-700">
          {visibleColumns.map(col => (
            <div
              key={col.key}
              className="py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400 flex-1"
            >
              {col.label}
            </div>
          ))}
        </div>
        {/* 滚动列表 */}
        <div style={{ height: '400px', overflowY: 'auto' }}>
          {data.map((rowData, index) => (
            <Row key={rowData.id} index={index} style={{}} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataTable;
