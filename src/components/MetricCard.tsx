import React from 'react';
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, BarChart3 } from 'lucide-react';
import type { MetricData } from '../types';

interface MetricCardProps {
  metric: MetricData;
}

const MetricCard: React.FC<MetricCardProps> = ({ metric }) => {
  const getIcon = () => {
    switch (metric.icon) {
      case 'users':
        return <Users className="w-8 h-8" />;
      case 'dollar-sign':
        return <DollarSign className="w-8 h-8" />;
      case 'shopping-cart':
        return <ShoppingCart className="w-8 h-8" />;
      case 'trending-up':
        return <BarChart3 className="w-8 h-8" />;
      default:
        return <BarChart3 className="w-8 h-8" />;
    }
  };

  const getChangeColor = () => {
    return metric.changeType === 'increase' ? 'text-green-500' : 'text-red-500';
  };

  const getChangeIcon = () => {
    return metric.changeType === 'increase' ? (
      <TrendingUp className="w-4 h-4" />
    ) : (
      <TrendingDown className="w-4 h-4" />
    );
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{metric.label}</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
            {metric.label.includes('收入') ? `¥${metric.value.toLocaleString()}` : metric.value.toLocaleString()}
          </p>
          <div className="flex items-center mt-2">
            <span className={`flex items-center text-sm font-medium ${getChangeColor()}`}>
              {getChangeIcon()}
              <span className="ml-1">{metric.change}%</span>
            </span>
            <span className="text-gray-500 dark:text-gray-400 text-sm ml-2">较上月</span>
          </div>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-full">
          <div className="text-blue-600 dark:text-blue-400">{getIcon()}</div>
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
