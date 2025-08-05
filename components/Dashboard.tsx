
import React from 'react';
import RealTimeMonitor from './RealTimeMonitor';
import ConsumptionPrediction from './ConsumptionPrediction';
import AnomalyAlerts from './AnomalyAlerts';
import SmartControls from './SmartControls';
import { Reports } from './Reports';

const Dashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      <div className="md:col-span-2 xl:col-span-3">
        <Reports />
      </div>
      <div className="md:col-span-2 xl:col-span-2">
        <RealTimeMonitor />
      </div>
      <div className="md:col-span-1">
        <SmartControls />
      </div>
      <div className="md:col-span-2 xl:col-span-2">
         <ConsumptionPrediction />
      </div>
       <div className="md:col-span-1">
        <AnomalyAlerts />
      </div>
    </div>
  );
};

export default Dashboard;