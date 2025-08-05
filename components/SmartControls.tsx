
import React, { useState } from 'react';
import Card from './Card';
import { Device } from '../types';

const initialDevices: Device[] = [
  { id: 'ac', name: 'Main HVAC System', isActive: true },
  { id: 'lighting', name: 'Factory Floor Lighting', isActive: true },
  { id: 'water_heater', name: 'Industrial Water Heater', isActive: false },
  { id: 'pumps', name: 'Circulation Pumps', isActive: true },
];

const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void }> = ({ checked, onChange }) => (
  <label className="relative inline-flex items-center cursor-pointer">
    <input type="checkbox" checked={checked} onChange={onChange} className="sr-only peer" />
    <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-2 peer-focus:ring-brand-primary peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-primary"></div>
  </label>
);

const SmartControls: React.FC = () => {
  const [devices, setDevices] = useState<Device[]>(initialDevices);

  const handleToggle = (id: string) => {
    setDevices(devices.map(d => d.id === id ? { ...d, isActive: !d.isActive } : d));
  };

  return (
    <Card title="Smart Load Control">
      <div className="space-y-4">
        {devices.map(device => (
          <div key={device.id} className="flex items-center justify-between bg-brand-secondary-dark p-3 rounded-lg">
            <span className="text-gray-200">{device.name}</span>
            <ToggleSwitch checked={device.isActive} onChange={() => handleToggle(device.id)} />
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SmartControls;
