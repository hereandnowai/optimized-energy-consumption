
export interface EnergyDataPoint {
  time: string;
  usage: number;
  predicted?: number;
}

export enum AnomalySeverity {
  High = 'High',
  Medium = 'Medium',
  Low = 'Low',
}

export interface Anomaly {
  id: string;
  timestamp: string;
  device: string;
  description: string;
  severity: AnomalySeverity;
}

export interface Device {
  id: string;
  name: string;
  isActive: boolean;
}
