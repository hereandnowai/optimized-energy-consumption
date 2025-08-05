import React, { useState } from 'react';
import Card from './Card';
import Icon from './Icon';
import { GoogleGenAI, Type } from '@google/genai';

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;

interface ReportData {
  energySaved: string;
  energySavedChange: string;
  costSavings: string;
  costSavingsChange: string;
  efficiency: string;
  efficiencyChange: string;
  summary: string;
}

const StatCard: React.FC<{ title: string, value: string, change: string }> = ({ title, value, change }) => (
  <div className="bg-brand-secondary-dark p-4 rounded-lg text-center h-full flex flex-col justify-center">
    <h3 className="text-gray-400 text-sm">{title}</h3>
    <p className="text-brand-primary text-2xl font-bold">{value}</p>
    <p className={`text-sm ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change} vs last period</p>
  </div>
);

export const Reports: React.FC = () => {
  const today = new Date().toISOString().split('T')[0];
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    if (!API_KEY) {
      setError("API Key is missing. Please configure it in your environment variables.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setReportData(null);

    try {
      const ai = new GoogleGenAI({ apiKey: API_KEY });
      const schema = {
        type: Type.OBJECT,
        properties: {
          energySaved: { type: Type.STRING, description: "Total energy saved in MWh, e.g., '1.2 MWh'" },
          energySavedChange: { type: Type.STRING, description: "Percentage change vs last period, e.g., '+15%'" },
          costSavings: { type: Type.STRING, description: "Estimated cost savings in USD, e.g., '$2,340'" },
          costSavingsChange: { type: Type.STRING, description: "Change in cost savings vs last period, e.g., '+$350'" },
          efficiency: { type: Type.STRING, description: "Overall efficiency percentage, e.g., '92.5%'" },
          efficiencyChange: { type: Type.STRING, description: "Change in efficiency vs last period, e.g., '+2.1%'" },
          summary: { type: Type.STRING, description: "A brief, two-sentence summary of the energy performance in this period." },
        },
        required: ["energySaved", "energySavedChange", "costSavings", "costSavingsChange", "efficiency", "efficiencyChange", "summary"]
      };

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a fictional but realistic energy report summary for a large industrial facility for the period: ${startDate} to ${endDate}.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: schema,
        },
      });

      const report = JSON.parse(response.text);
      setReportData(report);

    } catch (e) {
      console.error(e);
      setError("Failed to generate report. The AI model might be busy. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <Card title="Monthly Reports & Cost Insights">
      <div className="space-y-4">
        {/* Input Form */}
        <div className="flex flex-wrap items-end gap-4 p-4 bg-brand-secondary-dark rounded-lg">
          <div className="flex-grow">
            <label htmlFor="start-date" className="block text-sm font-medium text-gray-300 mb-1">Start Date</label>
            <input type="date" id="start-date" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"/>
          </div>
          <div className="flex-grow">
            <label htmlFor="end-date" className="block text-sm font-medium text-gray-300 mb-1">End Date</label>
            <input type="date" id="end-date" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full bg-gray-700 border-gray-600 text-white rounded-md p-2 focus:ring-brand-primary focus:border-brand-primary"/>
          </div>
          <div className="flex-shrink-0 w-full sm:w-auto">
            <button 
              onClick={handleGenerateReport}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 bg-brand-primary text-brand-secondary font-bold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
        </div>

        {/* Report Display Area */}
        {isLoading && <div className="text-center p-4 text-brand-primary">Generating your report with AI...</div>}
        {error && <div className="text-center p-4 text-red-400">{error}</div>}
        
        {!isLoading && !reportData && !error && (
            <div className="text-center p-8 bg-brand-secondary-dark rounded-lg">
                <p className="text-gray-300">Select a date range and click "Generate Report" to see your AI-powered energy insights.</p>
            </div>
        )}
        
        {reportData && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
              <StatCard title="Energy Saved" value={reportData.energySaved} change={reportData.energySavedChange} />
              <StatCard title="Est. Cost Savings" value={reportData.costSavings} change={reportData.costSavingsChange} />
              <StatCard title="Overall Efficiency" value={reportData.efficiency} change={reportData.efficiencyChange} />
              <div className="flex justify-center items-center">
                <button className="flex items-center gap-2 bg-brand-primary text-brand-secondary font-bold py-2 px-4 rounded-lg hover:bg-yellow-300 transition-colors duration-300">
                  <Icon type="download" className="h-5 w-5" />
                  Download Report
                </button>
              </div>
            </div>
             <div className="bg-brand-secondary-dark p-4 rounded-lg">
                <h3 className="text-lg font-bold text-brand-primary mb-2">AI-Generated Summary</h3>
                <p className="text-gray-300">{reportData.summary}</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};