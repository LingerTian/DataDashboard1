import { useRef, useEffect } from 'react';
import * as echarts from 'echarts';

import type { GeoData } from '../types';

interface GeoHeatMapProps {
  data: GeoData[];
  title?: string;
};

const GeoHeatMap = ({ data, title = 'Geo Heat Map' }: GeoHeatMapProps) => {
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    // Initialize chart
    const chart = echarts.init(chartRef.current);

    // Calculate min and max values
    const values = data.map((item: GeoData) => item.value);
    const min = Math.min(...values);
    const max = Math.max(...values);

    // Configure chart
    const option = {
      title: {
        text: title,
        left: 'center'
      },
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => `${params.name}: ${params.value}`
      },
      visualMap: {
        min: min,
        max: max,
        left: 'left',
        top: 'bottom',
        text: ['High', 'Low'],
        calculable: true,
        inRange: {
          color: ['#e0f7fa', '#80deea', '#26c6da', '#00acc1', '#00838f']
        }
      },
      series: [
        {
          name: 'Value',
          type: 'map',
          map: 'world',
          roam: false,
          data: data,
          label: {
            show: false
          },
          emphasis: {
            label: {
              show: true
            }
          }
        }
      ]
    };

    // Set chart option
    chart.setOption(option);

    // Cleanup function
    return () => chart.dispose();
  }, [data, title]);

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div ref={chartRef} className="w-full h-[400px]"></div>
    </div>
  );
};

export default GeoHeatMap;