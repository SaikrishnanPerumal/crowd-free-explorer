import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation } from 'lucide-react';
import type { SearchSuggestion } from '../types';
import { mockSuggestions, parseCoordinates } from '../utils/mockData';

interface SearchBarProps {
  onLocationSelect: (location: SearchSuggestion | { coordinates: { lat: number; lng: number }; name: string }) => void;
  isDark?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onLocationSelect, isDark = false }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isCoordinateMode, setIsCoordinateMode] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (query.length > 0) {
      const coordinates = parseCoordinates(query);
      if (coordinates) {
        setIsCoordinateMode(true);
        setSuggestions([]);
      } else {
        setIsCoordinateMode(false);
        const filtered = mockSuggestions.filter(location =>
          location.name.toLowerCase().includes(query.toLowerCase()) ||
          location.address.toLowerCase().includes(query.toLowerCase()) ||
          location.type.toLowerCase().includes(query.toLowerCase())
        );
        setSuggestions(filtered);
      }
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
      setIsCoordinateMode(false);
    }
  }, [query]);

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.name);
    setShowSuggestions(false);
    onLocationSelect(suggestion);
  };

  const handleCoordinateSearch = () => {
    const coordinates = parseCoordinates(query);
    if (coordinates) {
      onLocationSelect({
        coordinates,
        name: `Location at ${coordinates.lat}, ${coordinates.lng}`
      });
      setShowSuggestions(false);
    }
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coordinates = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          onLocationSelect({
            coordinates,
            name: 'Your Current Location'
          });
          setQuery('Your Current Location');
        },
        (error) => {
          console.error('Error getting location:', error);
        }
      );
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className={`h-5 w-5 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
        </div>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search landmarks, cafés, parks... or enter coordinates"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`w-full pl-12 pr-16 py-4 text-lg backdrop-blur-sm border-0 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all duration-300 ${
            isDark 
              ? 'bg-gray-800/90 text-white placeholder-gray-400 focus:bg-gray-800' 
              : 'bg-white/90 text-gray-900 placeholder-gray-500 focus:bg-white'
          }`}
        />
        <button
          onClick={handleGetCurrentLocation}
          className={`absolute inset-y-0 right-0 pr-4 flex items-center transition-colors duration-200 ${
            isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'
          }`}
          title="Use current location"
        >
          <Navigation className="h-5 w-5" />
        </button>
      </div>

      {showSuggestions && (
        <div className={`absolute top-full left-0 right-0 mt-2 backdrop-blur-sm rounded-2xl shadow-xl max-h-80 overflow-y-auto z-50 ${
          isDark 
            ? 'bg-gray-800/95 border border-gray-600' 
            : 'bg-white/95 border border-gray-100'
        }`}>
          {isCoordinateMode ? (
            <button
              onClick={handleCoordinateSearch}
              className={`w-full px-6 py-4 text-left transition-colors duration-200 border-b last:border-b-0 ${
                isDark 
                  ? 'hover:bg-gray-700 border-gray-600' 
                  : 'hover:bg-blue-50 border-gray-100'
              }`}
            >
              <div className="flex items-center space-x-3">
                <MapPin className={`h-5 w-5 flex-shrink-0 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                <div>
                  <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Search Coordinates</p>
                  <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Search location at {query}</p>
                </div>
              </div>
            </button>
          ) : (
            suggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                onClick={() => handleSuggestionClick(suggestion)}
                className={`w-full px-6 py-4 text-left transition-colors duration-200 border-b last:border-b-0 ${
                  isDark 
                    ? 'hover:bg-gray-700 border-gray-600' 
                    : 'hover:bg-blue-50 border-gray-100'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <MapPin className={`h-5 w-5 flex-shrink-0 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
                  <div>
                    <p className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{suggestion.name}</p>
                    <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{suggestion.address}</p>
                    <span className="inline-block px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full mt-1">
                      {suggestion.type}
                    </span>
                  </div>
                </div>
              </button>
            ))
          )}
          {!isCoordinateMode && suggestions.length === 0 && query.length > 0 && (
            <div className={`px-6 py-8 text-center ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              <p>No suggestions found for "{query}"</p>
              <p className="text-sm mt-1">Try entering coordinates like "40.7829, -73.9654"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;