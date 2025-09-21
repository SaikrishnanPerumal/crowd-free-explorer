import React from 'react';
import { MapPin, Star, Navigation, Share2 } from 'lucide-react';
import type { Location } from '../types';

interface LocationCardProps {
  location: Location | { coordinates: { lat: number; lng: number }; name: string };
  onGetDirections: () => void;
  isDark?: boolean;
}

const LocationCard: React.FC<LocationCardProps> = ({ location, onGetDirections, isDark = false }) => {
    const isFullLocation = (
    loc: Location | { coordinates: { lat: number; lng: number }; name: string }
  ): loc is Location => {
    return 'type' in loc && 'address' in loc;
  };

  const fullLocation = isFullLocation(location) ? location : null;

  return (
    <div className={`rounded-2xl shadow-lg p-6 mb-6 ${
      isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h2 className={`text-2xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{location.name}</h2>
          {fullLocation && (
            <>
              <div className={`flex items-center space-x-2 mb-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                <MapPin className="h-4 w-4" />
                <span className="text-sm">{fullLocation.address}</span>
              </div>
              {fullLocation.rating && (
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className={`font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{fullLocation.rating}</span>
                  </div>
                  <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>•</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium capitalize">
                    {fullLocation.type}
                  </span>
                </div>
              )}
            </>
          )}
          <div className={`flex items-center space-x-2 text-sm mt-2 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            <MapPin className="h-4 w-4" />
            <span>{location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)}</span>
          </div>
        </div>
        <button className={`p-2 transition-colors ${
          isDark ? 'text-gray-400 hover:text-gray-300' : 'text-gray-400 hover:text-gray-600'
        }`}>
          <Share2 className="h-5 w-5" />
        </button>
      </div>

      <div className="flex space-x-3">
        <button
          onClick={onGetDirections}
          className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold py-3 px-6 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 flex items-center justify-center space-x-2"
        >
          <Navigation className="h-5 w-5" />
          <span>Get Directions</span>
        </button>
      </div>
    </div>
  );
};

export default LocationCard;