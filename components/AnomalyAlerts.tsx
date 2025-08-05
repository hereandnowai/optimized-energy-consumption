
import React from 'react';
import Card from './Card';
import { Anomaly, AnomalySeverity } from '../types';
import Icon from './Icon';

const mockAnomalies: Anomaly[] = [
  { id: '1', timestamp: '14:32:10', device: 'Compressor #3', description: 'Sudden 50% usage spike', severity: AnomalySeverity.High },
  { id: '2', timestamp: '14:28:45', device: 'HVAC Zone 2', description: 'Unusual cyclical pattern', severity: AnomalySeverity.Medium },
  { id: '3', timestamp: '13:55:02', device: 'Lighting Grid A', description: 'Consumption below baseline', severity: AnomalySeverity.Low },
  { id: '4', timestamp: '11:10:15', device: 'Main Power Inlet', description: 'Voltage fluctuation detected', severity: AnomalySeverity.Medium },
];

const severityStyles: Record<AnomalySeverity, string> = {
  [AnomalySeverity.High]: 'bg-red-500/20 text-red-400 border-red-500',
  [AnomalySeverity.Medium]: 'bg-yellow-500/20 text-yellow-300 border-yellow-500',
  [AnomalySeverity.Low]: 'bg-blue-500/20 text-blue-400 border-blue-500',
};


const AnomalyAlerts: React.FC = () => {
  return (
    <Card title="Anomaly Detection Alerts">
      <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
        {mockAnomalies.map(anomaly => (
          <div key={anomaly.id} className={`flex items-start p-3 rounded-lg border-l-4 ${severityStyles[anomaly.severity]}`}>
            <Icon type="alert" className={`h-5 w-5 mr-3 mt-1 flex-shrink-0 ${severityStyles[anomaly.severity].split(' ')[1]}`} />
            <div>
              <p className="font-bold text-white">{anomaly.device}: <span className="font-normal">{anomaly.description}</span></p>
              <p className="text-xs text-gray-400">{anomaly.timestamp} - Severity: {anomaly.severity}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default AnomalyAlerts;
