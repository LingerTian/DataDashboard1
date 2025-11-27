import type { MetricData, TimeSeriesData, DetailedData, DistributionData, GeoHeatmapData } from '../types';

export const metrics: MetricData[] = [
  {
    id: 'users',
    label: '总用户数',
    value: 12580,
    change: '12.5',
    changeType: 'increase',
    icon: 'users',
  },
  {
    id: 'revenue',
    label: '总收入',
    value: 458900,
    change: '8.2',
    changeType: 'increase',
    icon: 'dollar-sign',
  },
  {
    id: 'orders',
    label: '订单数量',
    value: 3240,
    change: '5.8',
    changeType: 'increase',
    icon: 'shopping-cart',
  },
  {
    id: 'arpu',
    label: 'ARPU',
    value: 36.5,
    change: '3.2',
    changeType: 'increase',
    icon: 'trending-up',
  },
];

export const generateTimeSeriesData = (days: number): TimeSeriesData[] => {
  const data: TimeSeriesData[] = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    
    const users = Math.floor(3000 + Math.random() * 2000 + i * 50);
    const revenue = Math.floor(10000 + Math.random() * 5000 + i * 200);
    const orders = Math.floor(80 + Math.random() * 40 + i * 2);
    
    data.push({
      date: date.toISOString().split('T')[0],
      users,
      revenue,
      orders,
    });
  }
  
  return data;
};

export const detailedData: DetailedData[] = Array.from({ length: 1000 }, (_, i) => {
  const regions = ['华北', '华东', '华南', '西南', '西北'];
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * 365));
  
  return {
    id: i + 1,
    date: date.toISOString().split('T')[0],
    region: regions[Math.floor(Math.random() * regions.length)],
    users: Math.floor(500 + Math.random() * 1000),
    revenue: Math.floor(5000 + Math.random() * 15000),
    orders: Math.floor(20 + Math.random() * 80),
    lastUpdated: Date.now(),
  };
});

export const distributionData: DistributionData[] = [
  {
    name: '华北',
    value: 35,
    color: '#3B82F6',
  },
  {
    name: '华东',
    value: 28,
    color: '#10B981',
  },
  {
    name: '华南',
    value: 22,
    color: '#F59E0B',
  },
  {
    name: '西南',
    value: 10,
    color: '#EF4444',
  },
  {
    name: '西北',
    value: 5,
    color: '#8B5CF6',
  },
];

export const geoHeatmapData: GeoHeatmapData[] = [
  { name: '北京', value: 1200, coordinates: [116.4074, 39.9042] },
  { name: '上海', value: 1500, coordinates: [121.4737, 31.2304] },
  { name: '广州', value: 1100, coordinates: [113.2644, 23.1291] },
  { name: '深圳', value: 1300, coordinates: [114.0579, 22.5431] },
  { name: '成都', value: 800, coordinates: [104.0668, 30.5728] },
  { name: '杭州', value: 950, coordinates: [120.1551, 30.2741] },
  { name: '南京', value: 780, coordinates: [118.7969, 32.0603] },
  { name: '武汉', value: 820, coordinates: [114.3055, 30.5931] },
  { name: '重庆', value: 750, coordinates: [106.5516, 29.5630] },
  { name: '西安', value: 680, coordinates: [108.9398, 34.3416] },
  { name: '天津', value: 720, coordinates: [117.2008, 39.0842] },
  { name: '苏州', value: 880, coordinates: [120.6196, 31.3041] },
  { name: '郑州', value: 700, coordinates: [113.6254, 34.7466] },
  { name: '长沙', value: 650, coordinates: [112.9388, 28.2282] },
  { name: '东莞', value: 760, coordinates: [113.7539, 23.0418] },
  { name: '青岛', value: 620, coordinates: [120.3826, 36.0671] },
  { name: '沈阳', value: 580, coordinates: [123.4328, 41.8045] },
  { name: '宁波', value: 740, coordinates: [121.5497, 29.8683] },
  { name: '昆明', value: 520, coordinates: [102.7126, 25.0406] },
  { name: '福州', value: 560, coordinates: [119.3062, 26.0745] },
];
