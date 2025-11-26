import type { MetricData, TimeSeriesData, DetailedData, DistributionData, GeoData } from '../types';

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

export const detailedData: DetailedData[] = Array.from({ length: 20 }, (_, i) => {
  const regions = ['华北', '华东', '华南', '西南', '西北'];
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * 30));
  
  return {
    id: i + 1,
    date: date.toISOString().split('T')[0],
    region: regions[Math.floor(Math.random() * regions.length)],
    users: Math.floor(500 + Math.random() * 1000),
    revenue: Math.floor(5000 + Math.random() * 15000),
    orders: Math.floor(20 + Math.random() * 80),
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

// Generate geo data
export const generateGeoData = (): GeoData[] => {
  const regions = ['华北', '华东', '华南', '西南', '西北'];
  return regions.map(region => ({
    region,
    value: Math.floor(Math.random() * 1000) + 100,
  }));
};
