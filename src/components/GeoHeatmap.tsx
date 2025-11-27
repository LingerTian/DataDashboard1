import React from 'react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import type { GeoHeatmapData } from '../types';

interface GeoHeatmapProps {
  data: GeoHeatmapData[];
  onDataClick?: (data: GeoHeatmapData) => void;
}

const GeoHeatmap: React.FC<GeoHeatmapProps> = ({ data, onDataClick }) => {
  // 转换地理坐标到图表坐标
  const transformData = data.map((item) => ({
    ...item,
    x: item.coordinates[0],
    y: item.coordinates[1],
  }));

  // 计算颜色渐变
  const getColor = (value: number) => {
    const maxValue = Math.max(...data.map((d) => d.value));
    const ratio = value / maxValue;
    if (ratio < 0.2) return '#3B82F6'; // 蓝色
    if (ratio < 0.4) return '#60A5FA'; // 浅蓝色
    if (ratio < 0.6) return '#F59E0B'; // 橙色
    if (ratio < 0.8) return '#EF4444'; // 红色
    return '#DC2626'; // 深红色
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">地理热力图</h2>
        <div className="flex items-center space-x-2">
          <div className="text-xs text-gray-500 dark:text-gray-400">数据密度</div>
          <div className="flex space-x-1">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <div className="w-3 h-3 rounded-full bg-blue-400"></div>
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-red-600"></div>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={400}>
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            type="number"
            dataKey="x"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#d1d5db"
            domain={[73, 136]} // 中国经度范围
            tickFormatter={(value) => `${value.toFixed(0)}°E`}
          />
          <YAxis
            type="number"
            dataKey="y"
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#d1d5db"
            domain={[18, 54]} // 中国纬度范围
            tickFormatter={(value) => `${value.toFixed(0)}°N`}
          />
          <Tooltip
            labelFormatter={(value) => {
              const point = data.find((d) => d.coordinates[0] === value);
              return point ? point.name : '';
            }}
            formatter={(value) => {
              const point = data.find((d) => Math.abs(d.coordinates[0] - value[0]) < 0.01);
              return point ? [`数值: ${point.value}`, ''] : [];
            }}
          />
          <Legend
            iconType="circle"
          />
          <Scatter
            name="数据密度"
            data={transformData}
            cursor="pointer"
          >
            {transformData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={getColor(entry.value)}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center">
        点击地图上的点查看详细数据
      </div>
    </div>
  );
};

export default GeoHeatmap;