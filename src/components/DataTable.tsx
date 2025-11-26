import React from 'react';
import type { DetailedData } from '../types';

interface DataTableProps {
  data: DetailedData[];
}

const DataTable: React.FC<DataTableProps> = ({ data }) => {
  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">详细数据列表</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">日期</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">地区</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">用户数</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">收入</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">订单数量</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr
                key={item.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{item.date}</td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{item.region}</td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{item.users.toLocaleString()}</td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">¥{item.revenue.toLocaleString()}</td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">{item.orders.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
