import React, { useState, useMemo } from 'react';
import { List } from 'react-window';
import { Download, Settings, Eye, EyeOff } from 'lucide-react';
import * as XLSX from 'xlsx';
import type { DetailedData, ColumnConfig } from '../types';

interface DataTableProps {
  data: DetailedData[];
  columnConfig: ColumnConfig[];
  highlightedRows: Set<number>;
  onToggleColumn: (columnId: string) => void;
  onExport: () => DetailedData[];
}

const DataTable: React.FC<DataTableProps> = ({ data, columnConfig, highlightedRows, onToggleColumn, onExport }) => {
  const [showColumnSettings, setShowColumnSettings] = useState(false);
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({
    date: '',
    region: '',
    users: '',
    revenue: '',
    orders: '',
  });

  // 过滤可见列
  const visibleColumns = useMemo(() => {
    return columnConfig.filter((column) => column.visible);
  }, [columnConfig]);

  // 过滤数据
  const filteredData = useMemo(() => {
    return data.filter((row) => {
      return visibleColumns.every((column) => {
        const filterValue = columnFilters[column.id]?.toLowerCase() || '';
        if (!filterValue) return true;
        
        const cellValue = String(row[column.id as keyof DetailedData]).toLowerCase();
        return cellValue.includes(filterValue);
      });
    });
  }, [data, visibleColumns, columnFilters]);

  // 导出数据到Excel
  const handleExport = () => {
    const exportData = onExport();
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, '数据');
    XLSX.writeFile(workbook, `数据导出_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  // 渲染表头
  const renderHeader = () => (
    <div className="flex border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
      {visibleColumns.map((column) => (
        <div
          key={column.id}
          className="px-4 py-3 text-left text-sm font-medium text-gray-500 dark:text-gray-400 border-r border-gray-200 dark:border-gray-700 last:border-r-0"
          style={{ width: `${100 / visibleColumns.length}%` }}
        >
          {column.label}
        </div>
      ))}
    </div>
  );

  // 渲染行
  const renderRow = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const row = filteredData[index];
    const isHighlighted = highlightedRows.has(row.id);
    const isRecentlyUpdated = row.lastUpdated && Date.now() - row.lastUpdated < 3000;

    return (
      <div
        key={row.id}
        style={style}
        className={`flex border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer ${
          isHighlighted ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''
        } ${isRecentlyUpdated ? 'animate-pulse' : ''}`}
      >
        {visibleColumns.map((column) => (
          <div
            key={column.id}
            className="px-4 py-3 text-sm text-gray-900 dark:text-white border-r border-gray-200 dark:border-gray-700 last:border-r-0"
            style={{ width: `${100 / visibleColumns.length}%` }}
          >
            {column.id === 'revenue' 
              ? `¥${row[column.id as keyof DetailedData].toLocaleString()}`
              : row[column.id as keyof DetailedData].toLocaleString()
            }
          </div>
        ))}
      </div>
    );
  };

  // 渲染列筛选器
  const renderColumnFilters = () => (
    <div className="flex border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      {visibleColumns.map((column) => (
        <div
          key={column.id}
          className="px-4 py-2 border-r border-gray-200 dark:border-gray-700 last:border-r-0"
          style={{ width: `${100 / visibleColumns.length}%` }}
        >
          <input
            type="text"
            placeholder={`筛选${column.label}...`}
            value={columnFilters[column.id] || ''}
            onChange={(e) => setColumnFilters((prev) => ({ ...prev, [column.id]: e.target.value }))}
            className="w-full text-sm px-2 py-1 border border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">详细数据列表</h2>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowColumnSettings(!showColumnSettings)}
            className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Settings size={16} />
            <span>列设置</span>
          </button>
          <button
            onClick={handleExport}
            className="flex items-center space-x-1 px-3 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Download size={16} />
            <span>导出</span>
          </button>
        </div>
      </div>

      {/* 列设置面板 */}
      {showColumnSettings && (
        <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-2">选择显示的列</h3>
          <div className="flex flex-wrap gap-2">
            {columnConfig.map((column) => (
              <button
                key={column.id}
                onClick={() => onToggleColumn(column.id)}
                className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  column.visible
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {column.visible ? <Eye size={12} /> : <EyeOff size={12} />}
                <span>{column.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 表格 */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
        {renderHeader()}
        {renderColumnFilters()}
        <div style={{ height: 500 }}>
          <List
            height={500}
            rowCount={filteredData.length}
            rowHeight={52} // 行高
            width="100%"
          >
            {renderRow}
          </List>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="mt-4 text-sm text-gray-500 dark:text-gray-400">
        显示 {filteredData.length} 条数据中的 1-{Math.min(filteredData.length, 50)} 条
      </div>
    </div>
  );
};

export default DataTable;
