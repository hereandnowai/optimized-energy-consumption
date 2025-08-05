
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from './Card';
import { EnergyDataPoint } from '../types';

const generatePredictionData = (): EnergyDataPoint[] => {
  const data: EnergyDataPoint[] = [];
  const now = new Date();
  for (let i = 0; i < 12; i++) {
    const time = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i, now.getHours());
    const usage = 60 + Math.sin(i / 2) * 15 + (Math.random() * 8 - 4);
    const predicted = usage + (Math.random() * 10 - 5);
    data.push({
      time: `${time.getHours()}:00`,
      usage: parseFloat(usage.toFixed(2)),
      predicted: parseFloat(predicted.toFixed(2)),
    });
  }
  return data;
};

const ConsumptionPrediction: React.FC = () => {
  const data = generatePredictionData();

  return (
    <Card title="AI-Based Consumption Prediction">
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
              labelStyle={{ color: '#ffffff' }}
            />
            <Legend wrapperStyle={{color: '#ffffff'}}/>
            <Line type="monotone" dataKey="usage" name="Historical" stroke="#a0aec0" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="predicted" name="Predicted" stroke="#FFDF00" strokeWidth={2} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default ConsumptionPrediction;
