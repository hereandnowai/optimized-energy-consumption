
import { useState, useEffect } from 'react';
import { EnergyDataPoint } from '../types';

const generateInitialData = (): EnergyDataPoint[] => {
  const data: EnergyDataPoint[] = [];
  const now = Date.now();
  for (let i = 50; i > 0; i--) {
    const time = now - i * 5000;
    const usage = 50 + Math.sin(time / 60000) * 20 + (Math.random() * 10 - 5);
    data.push({
      time: new Date(time).toLocaleTimeString(),
      usage: Math.max(0, parseFloat(usage.toFixed(2))),
    });
  }
  return data;
};

export const useEnergyData = () => {
  const [data, setData] = useState<EnergyDataPoint[]>(generateInitialData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(currentData => {
        const now = Date.now();
        const usage = 50 + Math.sin(now / 60000) * 20 + (Math.random() * 10 - 5);
        const newDataPoint: EnergyDataPoint = {
          time: new Date(now).toLocaleTimeString(),
          usage: Math.max(0, parseFloat(usage.toFixed(2))),
        };
        return [...currentData.slice(1), newDataPoint];
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return data;
};
