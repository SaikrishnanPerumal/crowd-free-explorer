export interface Location {
  id: string;
  name: string;
  type: 'landmark' | 'cafe' | 'park' | 'restaurant' | 'museum' | 'attraction';
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  rating: number;
  popularTimes: number[];
  crowdLevel: 'low' | 'medium' | 'high';
}

export interface HiddenSpot {
  id: string;
  name: string;
  type: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  address: string;
  description: string;
  distanceFromMain: number;
  crowdLevel: 'low' | 'medium' | 'high';
  rating: number;
  tags: string[];
}

export interface CrowdPrediction {
  timeSlot: string;
  crowdLevel: 'low' | 'medium' | 'high';
  confidence: number;
  factors: {
    weather: string;
    events: string[];
    historicalData: string;
  };
}

export interface SearchSuggestion {
  id: string;
  name: string;
  address: string;
  type: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}