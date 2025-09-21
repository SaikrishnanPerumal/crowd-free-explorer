import React from 'react';
import { Clock, Users, TrendingDown, TrendingUp, Minus, CloudSun, Calendar } from 'lucide-react';
import type { CrowdPrediction as CrowdPredictionType } from '../types';

interface CrowdPredictionProps {
  predictions: CrowdPredictionType[];
  isDark?: boolean;
}

const CrowdPrediction: React.FC<CrowdPredictionProps> = ({ predictions, isDark = false }) => {
  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'low': return isDark ? 'text-green-400 bg-green-900/30' : 'text-green-600 bg-green-100';
      case 'medium': return isDark ? 'text-yellow-400 bg-yellow-900/30' : 'text-yellow-600 bg-yellow-100';
      case 'high': return isDark ? 'text-red-400 bg-red-900/30' : 'text-red-600 bg-red-100';
      default: return isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-600 bg-gray-100';
    }
  };

  const getCrowdIcon = (level: string) => {
    switch (level) {
      case 'low': return <TrendingDown className="h-4 w-4" />;
      case 'medium': return <Minus className="h-4 w-4" />;
      case 'high': return <TrendingUp className="h-4 w-4" />;
      default: return <Users className="h-4 w-4" />;
    }
  };

  const bestTimes = predictions.filter(p => p.crowdLevel === 'low').slice(0, 2);

  return (
    <div className="space-y-6">
      {/* Best Times Highlight */}
      <div className={`rounded-2xl p-6 ${
        isDark 
          ? 'bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-700' 
          : 'bg-gradient-to-r from-green-50 to-blue-50 border border-green-200'
      }`}>
        <div className="flex items-center space-x-2 mb-4">
          <div className={`p-2 rounded-lg ${isDark ? 'bg-green-900/30' : 'bg-green-100'}`}>
            <Clock className={`h-5 w-5 ${isDark ? 'text-green-400' : 'text-green-600'}`} />
          </div>
          <h3 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Best Times to Visit</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {bestTimes.map((prediction, index) => (
            <div key={index} className={`rounded-xl p-4 shadow-sm ${
              isDark 
                ? 'bg-gray-800 border border-green-700' 
                : 'bg-white border border-green-100'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{prediction.timeSlot}</span>
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getCrowdColor(prediction.crowdLevel)}`}>
                  {getCrowdIcon(prediction.crowdLevel)}
                  <span className="capitalize">{prediction.crowdLevel} crowds</span>
                </div>
              </div>
              <p className={`text-sm mb-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{prediction.factors.weather}</p>
              <div className={`text-xs font-medium ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                {prediction.confidence}% confidence
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Timeline */}
      <div className={`rounded-2xl p-6 shadow-lg ${
        isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white'
      }`}>
        <h3 className={`text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Crowd Predictions Throughout the Day</h3>
        <div className="space-y-4">
          {predictions.map((prediction, index) => (
            <div key={index} className={`border rounded-xl p-4 hover:shadow-md transition-shadow duration-200 ${
              isDark ? 'border-gray-600 hover:bg-gray-700/50' : 'border-gray-200 hover:bg-gray-50'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Clock className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
                  <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{prediction.timeSlot}</span>
                </div>
                <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getCrowdColor(prediction.crowdLevel)}`}>
                  {getCrowdIcon(prediction.crowdLevel)}
                  <span className="capitalize">{prediction.crowdLevel}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-start space-x-2">
                  <CloudSun className="h-4 w-4 text-blue-500 mt-0.5" />
                  <div>
                    <p className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Weather</p>
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{prediction.factors.weather}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Calendar className="h-4 w-4 text-purple-500 mt-0.5" />
                  <div>
                    <p className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Events</p>
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
                      {prediction.factors.events.length > 0 
                        ? prediction.factors.events.join(', ')
                        : 'No special events'
                      }
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-2">
                  <Users className="h-4 w-4 text-orange-500 mt-0.5" />
                  <div>
                    <p className={`font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Historical Data</p>
                    <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{prediction.factors.historicalData}</p>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-right">
                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  Confidence: {prediction.confidence}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CrowdPrediction;