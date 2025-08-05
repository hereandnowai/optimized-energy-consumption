
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useEnergyData } from '../hooks/useEnergyData';
import Card from './Card';

const RealTimeMonitor: React.FC = () => {
  const data = useEnergyData();

  return (
    <Card title="Real-Time Energy Monitoring">
      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
            <XAxis dataKey="time" stroke="#a0aec0" fontSize={12} tick={{ fill: '#a0aec0' }} />
            <YAxis stroke="#a0aec0" fontSize={12} tick={{ fill: '#a0aec0' }} label={{ value: 'kWh', angle: -90, position: 'insideLeft', fill: '#a0aec0' }}/>
            <Tooltip
              contentStyle={{
                backgroundColor: '#002020',
                borderColor: '#FFDF00',
                color: '#ffffff'
              }}
              itemStyle={{ color: '#FFDF00' }}
              labelStyle={{ color: '#ffffff' }}
            />
            <Legend wrapperStyle={{color: '#ffffff'}}/>
            <Line type="monotone" dataKey="usage" stroke="#FFDF00" strokeWidth={2} dot={false} isAnimationActive={false}/>
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default RealTimeMonitor;
