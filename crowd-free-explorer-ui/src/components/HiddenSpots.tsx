import React from 'react';
import { MapPin, Star, Eye, Navigation2, Tag } from 'lucide-react';
import type { HiddenSpot } from '../types';

interface HiddenSpotsProps {
  spots: HiddenSpot[];
  onSpotSelect: (spot: HiddenSpot) => void;
  isDark?: boolean;
}

const HiddenSpots: React.FC<HiddenSpotsProps> = ({ spots, onSpotSelect, isDark = false }) => {
  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'low': return isDark ? 'text-green-400 bg-green-900/30' : 'text-green-600 bg-green-100';
      case 'medium': return isDark ? 'text-yellow-400 bg-yellow-900/30' : 'text-yellow-600 bg-yellow-100';
      case 'high': return isDark ? 'text-red-400 bg-red-900/30' : 'text-red-600 bg-red-100';
      default: return isDark ? 'text-gray-400 bg-gray-700' : 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className={`rounded-2xl p-6 shadow-lg ${
      isDark 
        ? 'bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20 border border-gray-700' 
        : 'bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50'
    }`}>
      <div className="flex items-center space-x-3 mb-6">
        <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-900/30' : 'bg-purple-100'}`}>
          <Eye className={`h-6 w-6 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
        </div>
        <div>
          <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Hidden Nearby Gems</h3>
          <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Discover local secrets away from the crowds</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {spots.map((spot) => (
          <div
            key={spot.id}
            className={`backdrop-blur-sm rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 ${
              isDark 
                ? 'bg-gray-800/80 border border-gray-600/50 hover:bg-gray-800/90' 
                : 'bg-white/80 border border-white/50 hover:bg-white/90'
            }`}
            onClick={() => onSpotSelect(spot)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className={`font-bold text-lg mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{spot.name}</h4>
                <p className={`font-medium text-sm ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>{spot.type}</p>
              </div>
              <div className="flex items-center space-x-1 text-yellow-500">
                <Star className="h-4 w-4 fill-current" />
                <span className={`text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{spot.rating}</span>
              </div>
            </div>

            <p className={`text-sm mb-4 line-clamp-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{spot.description}</p>

            <div className="space-y-3">
              <div className={`flex items-center space-x-2 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                <Navigation2 className="h-4 w-4" />
                <span>{spot.distanceFromMain} miles away • {spot.address}</span>
              </div>

              <div className="flex items-center justify-between">
                <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getCrowdColor(spot.crowdLevel)}`}>
                  <span className="w-2 h-2 rounded-full bg-current"></span>
                  <span className="capitalize">{spot.crowdLevel} crowd</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className={`h-3 w-3 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
                  <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>View location</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {spot.tags.map((tag, index) => (
                  <span
                    key={index}
                    className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                      isDark 
                        ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 text-blue-300' 
                        : 'bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800'
                    }`}
                  >
                    <Tag className="h-3 w-3" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className={`mt-4 pt-3 border-t ${
              isDark ? 'border-gray-600' : 'border-gray-200'
            }`}>
              <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-200 text-sm">
                Get Directions
              </button>
            </div>
          </div>
        ))}
      </div>

      {spots.length === 0 && (
        <div className="text-center py-12">
          <Eye className={`h-12 w-12 mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-300'}`} />
          <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>No hidden spots found nearby</p>
          <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Try searching for a different location</p>
        </div>
      )}
    </div>
  );
};

export default HiddenSpots;