import { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import SearchBar from './components/SearchBar';
import LocationCard from './components/LocationCard';
import CrowdPrediction from './components/CrowdPrediction';
import HiddenSpots from './components/HiddenSpots';
import ThemeToggle from './components/ThemeToggle';
import type { Location, SearchSuggestion, HiddenSpot } from './types';
import { generateHiddenSpots, generateCrowdPredictions } from './utils/mockData';

function App() {
  const [selectedLocation, setSelectedLocation] = useState<Location | { coordinates: { lat: number; lng: number }; name: string } | null>(null);
  const [hiddenSpots, setHiddenSpots] = useState<HiddenSpot[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const handleLocationSelect = (location: SearchSuggestion | { coordinates: { lat: number; lng: number }; name: string }) => {
    // Convert SearchSuggestion to Location format if needed
    const locationData: Location = 'type' in location ? {
      id: location.id,
      name: location.name,
      type: location.type.toLowerCase() as Location['type'],
      coordinates: location.coordinates,
      address: location.address,
      rating: 4.5,
      popularTimes: [20, 30, 60, 80, 70, 40, 25],
      crowdLevel: 'medium'
    } : {
      id: 'custom-location',
      name: location.name,
      type: 'landmark',
      coordinates: location.coordinates,
      address: `${location.coordinates.lat}, ${location.coordinates.lng}`,
      rating: 0,
      popularTimes: [20, 30, 60, 80, 70, 40, 25],
      crowdLevel: 'medium'
    };

    setSelectedLocation(locationData);
    setHiddenSpots(generateHiddenSpots(locationData));
    setShowResults(true);
  };

  const handleSpotSelect = (spot: HiddenSpot) => {
    // Convert HiddenSpot to Location format
    const spotAsLocation: Location = {
      id: spot.id,
      name: spot.name,
      type: 'attraction',
      coordinates: spot.coordinates,
      address: spot.address,
      rating: spot.rating,
      popularTimes: [10, 15, 25, 35, 30, 20, 15],
      crowdLevel: spot.crowdLevel
    };

    setSelectedLocation(spotAsLocation);
    setHiddenSpots(generateHiddenSpots(spotAsLocation));
  };

  const handleGetDirections = () => {
    if (selectedLocation) {
      const { lat, lng } = selectedLocation.coordinates;
      const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
      window.open(url, '_blank');
    }
  };

  const crowdPredictions = generateCrowdPredictions();

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      {/* Header */}
      <header className={`backdrop-blur-sm shadow-sm sticky top-0 z-40 ${
        isDark ? 'bg-gray-900/80 border-b border-gray-700' : 'bg-white/80'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl">
              <Compass className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Crowd-Free Explorer
              </h1>
              <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Discover the perfect time to visit, without the crowds</p>
            </div>
            </div>
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {!showResults ? (
          /* Welcome Screen */
          <div className="text-center mb-12">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-6">
                <Sparkles className="h-5 w-5 text-purple-600" />
                <span className="text-purple-800 font-medium">AI-Powered Crowd Predictions</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Explore Without the Crowds
              </h2>
              <p className={`text-xl max-w-3xl mx-auto mb-8 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                Find the perfect time to visit any location and discover hidden gems nearby that locals love but tourists never find.
              </p>
            </div>
            <SearchBar onLocationSelect={handleLocationSelect} isDark={isDark} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className={`backdrop-blur-sm rounded-2xl p-6 text-center ${
                isDark ? 'bg-gray-800/60 border border-gray-700' : 'bg-white/60'
              }`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  isDark ? 'bg-blue-900/30' : 'bg-blue-100'
                }`}>
                  <Compass className={`h-6 w-6 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
                </div>
                <h3 className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Smart Predictions</h3>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>AI analyzes foot traffic, weather, and events to predict the best visiting times</p>
              </div>
              <div className={`backdrop-blur-sm rounded-2xl p-6 text-center ${
                isDark ? 'bg-gray-800/60 border border-gray-700' : 'bg-white/60'
              }`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  isDark ? 'bg-purple-900/30' : 'bg-purple-100'
                }`}>
                  <Sparkles className={`h-6 w-6 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
                </div>
                <h3 className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Hidden Gems</h3>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Discover secret spots nearby that offer similar experiences without the crowds</p>
              </div>
              <div className={`backdrop-blur-sm rounded-2xl p-6 text-center ${
                isDark ? 'bg-gray-800/60 border border-gray-700' : 'bg-white/60'
              }`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${
                  isDark ? 'bg-green-900/30' : 'bg-green-100'
                }`}>
                  <div className={`w-6 h-6 rounded-full ${isDark ? 'bg-green-400' : 'bg-green-600'}`}></div>
                </div>
                <h3 className={`font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Real-Time Data</h3>
                <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Get up-to-date crowd levels and weather conditions for informed decisions</p>
              </div>
            </div>
          </div>
        ) : (
          /* Results Screen */
          <div className="space-y-8">
            {/* Back to search */}
            <button 
              onClick={() => setShowResults(false)}
              className={`font-medium transition-colors duration-200 ${
                isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'
              }`}
            >
              ← Back to search
            </button>

            {selectedLocation && (
              <LocationCard 
                location={selectedLocation} 
                onGetDirections={handleGetDirections}
                isDark={isDark}
              />
            )}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <CrowdPrediction predictions={crowdPredictions} isDark={isDark} />
              </div>
              <div className="xl:col-span-1">
                <div className="sticky top-24">
                  <HiddenSpots 
                    spots={hiddenSpots} 
                    onSpotSelect={handleSpotSelect}
                    isDark={isDark}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className={`backdrop-blur-sm border-t mt-16 ${
        isDark ? 'bg-gray-900/60 border-gray-700' : 'bg-white/60 border-gray-200'
      }`}>
        <div className={`max-w-7xl mx-auto px-4 py-8 text-center ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          <p>&copy; 2025 Crowd-Free Explorer. Helping you explore smarter, not harder.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;