import React from 'react';
import type { DistributionData } from '../types';

interface HeatMapProps {
  data: DistributionData[];
}

const HeatMap: React.FC<HeatMapProps> = ({ data }) => {
  // 计算各地区的颜色深度，根据value值从浅到深
  const getColor = (value: number) => {
    const percentage = value / 100;
    if (percentage < 0.2) return '#dbeafe'; // 浅蓝
    if (percentage < 0.4) return '#bfdbfe'; // 中蓝
    if (percentage < 0.6) return '#93c5fd'; // 深蓝
    if (percentage < 0.8) return '#60a5fa'; // 更深的蓝
    return '#3b82f6'; // 最深的蓝
  };

  // 模拟中国地图的简单SVG
  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">地区数据热力图</h2>
      <div className="flex justify-center items-center">
        <svg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="dark:bg-gray-800">
          {/* 背景 */}
          <rect width="400" height="300" fill="#f3f4f6" rx="8" className="dark:fill-gray-800" />
          
          {/* 华北地区 */}
          <rect x="100" y="50" width="80" height="60" fill={getColor(data.find(d => d.name === '华北')?.value || 0)} rx="4" stroke="#9ca3af" strokeWidth="1" />
          <text x="140" y="85" textAnchor="middle" fill="#111827" fontSize="12" className="dark:fill-white">华北</text>
          <text x="140" y="100" textAnchor="middle" fill="#111827" fontSize="10" className="dark:fill-white">{data.find(d => d.name === '华北')?.value || 0}%</text>
          
          {/* 华东地区 */}
          <rect x="200" y="50" width="80" height="60" fill={getColor(data.find(d => d.name === '华东')?.value || 0)} rx="4" stroke="#9ca3af" strokeWidth="1" />
          <text x="240" y="85" textAnchor="middle" fill="#111827" fontSize="12" className="dark:fill-white">华东</text>
          <text x="240" y="100" textAnchor="middle" fill="#111827" fontSize="10" className="dark:fill-white">{data.find(d => d.name === '华东')?.value || 0}%</text>
          
          {/* 华南地区 */}
          <rect x="200" y="130" width="80" height="60" fill={getColor(data.find(d => d.name === '华南')?.value || 0)} rx="4" stroke="#9ca3af" strokeWidth="1" />
          <text x="240" y="165" textAnchor="middle" fill="#111827" fontSize="12" className="dark:fill-white">华南</text>
          <text x="240" y="180" textAnchor="middle" fill="#111827" fontSize="10" className="dark:fill-white">{data.find(d => d.name === '华南')?.value || 0}%</text>
          
          {/* 西南地区 */}
          <rect x="100" y="130" width="80" height="60" fill={getColor(data.find(d => d.name === '西南')?.value || 0)} rx="4" stroke="#9ca3af" strokeWidth="1" />
          <text x="140" y="165" textAnchor="middle" fill="#111827" fontSize="12" className="dark:fill-white">西南</text>
          <text x="140" y="180" textAnchor="middle" fill="#111827" fontSize="10" className="dark:fill-white">{data.find(d => d.name === '西南')?.value || 0}%</text>
          
          {/* 西北地区 */}
          <rect x="50" y="90" width="80" height="60" fill={getColor(data.find(d => d.name === '西北')?.value || 0)} rx="4" stroke="#9ca3af" strokeWidth="1" />
          <text x="90" y="125" textAnchor="middle" fill="#111827" fontSize="12" className="dark:fill-white">西北</text>
          <text x="90" y="140" textAnchor="middle" fill="#111827" fontSize="10" className="dark:fill-white">{data.find(d => d.name === '西北')?.value || 0}%</text>
          
          {/* 图例 */}
          <g transform="translate(300, 50)">
            <text x="0" y="0" fill="#111827" fontSize="12" fontWeight="bold" className="dark:fill-white">图例</text>
            <rect x="0" y="20" width="20" height="20" fill="#dbeafe" rx="2" stroke="#9ca3af" strokeWidth="1" />
            <text x="30" y="35" fill="#111827" fontSize="10" className="dark:fill-white">0-20%</text>
            <rect x="0" y="45" width="20" height="20" fill="#93c5fd" rx="2" stroke="#9ca3af" strokeWidth="1" />
            <text x="30" y="60" fill="#111827" fontSize="10" className="dark:fill-white">40-60%</text>
            <rect x="0" y="70" width="20" height="20" fill="#3b82f6" rx="2" stroke="#9ca3af" strokeWidth="1" />
            <text x="30" y="85" fill="#111827" fontSize="10" className="dark:fill-white">80-100%</text>
          </g>
        </svg>
      </div>
    </div>
  );
};

export default HeatMap;