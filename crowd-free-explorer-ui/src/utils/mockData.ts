import type { Location, HiddenSpot, CrowdPrediction, SearchSuggestion } from '../types';

export const mockSuggestions: SearchSuggestion[] = [
  {
    id: '1',
    name: 'Central Park',
    address: 'New York, NY 10024, USA',
    type: 'Park',
    coordinates: { lat: 40.7829, lng: -73.9654 }
  },
  {
    id: '2',
    name: 'Times Square',
    address: 'Manhattan, NY 10036, USA',
    type: 'Landmark',
    coordinates: { lat: 40.7580, lng: -73.9855 }
  },
  {
    id: '3',
    name: 'Brooklyn Bridge',
    address: 'New York, NY 10038, USA',
    type: 'Landmark',
    coordinates: { lat: 40.7061, lng: -73.9969 }
  },
  {
    id: '4',
    name: 'High Line Park',
    address: 'New York, NY 10011, USA',
    type: 'Park',
    coordinates: { lat: 40.7480, lng: -74.0048 }
  },
  {
    id: '5',
    name: 'Museum of Modern Art',
    address: '11 W 53rd St, New York, NY 10019, USA',
    type: 'Museum',
    coordinates: { lat: 40.7614, lng: -73.9776 }
  },
  {
    id: '6',
    name: 'Blue Bottle Coffee',
    address: '160 Berry St, Brooklyn, NY 11249, USA',
    type: 'Cafe',
    coordinates: { lat: 40.7218, lng: -73.9618 }
  }
];

export const generateHiddenSpots = (mainLocation: Location): HiddenSpot[] => [
  {
    id: 'h1',
    name: 'Secret Garden Rooftop',
    type: 'Hidden Garden',
    coordinates: {
      lat: mainLocation.coordinates.lat + 0.003,
      lng: mainLocation.coordinates.lng + 0.002
    },
    address: '2 blocks northeast',
    description: 'A tranquil rooftop garden known only to locals, perfect for quiet moments',
    distanceFromMain: 0.2,
    crowdLevel: 'low',
    rating: 4.8,
    tags: ['peaceful', 'instagram-worthy', 'free']
  },
  {
    id: 'h2',
    name: 'Underground Art Gallery',
    type: 'Art Space',
    coordinates: {
      lat: mainLocation.coordinates.lat - 0.002,
      lng: mainLocation.coordinates.lng + 0.004
    },
    address: '3 blocks southeast',
    description: 'Intimate gallery featuring emerging local artists in a converted basement',
    distanceFromMain: 0.3,
    crowdLevel: 'low',
    rating: 4.6,
    tags: ['artistic', 'unique', 'cultural']
  },
  {
    id: 'h3',
    name: "Local's Favorite Viewpoint",
    type: 'Scenic Spot',
    coordinates: {
      lat: mainLocation.coordinates.lat + 0.001,
      lng: mainLocation.coordinates.lng - 0.003
    },
    address: '1 block west',
    description: 'Best views without the tourist crowds - locals come here for sunset',
    distanceFromMain: 0.15,
    crowdLevel: 'low',
    rating: 4.9,
    tags: ['scenic', 'sunset', 'photography']
  }
];

export const generateCrowdPredictions = (): CrowdPrediction[] => [
  {
    timeSlot: '6:00 AM - 8:00 AM',
    crowdLevel: 'low',
    confidence: 92,
    factors: {
      weather: 'Clear skies, 72°F',
      events: [],
      historicalData: 'Historically 15% capacity'
    }
  },
  {
    timeSlot: '8:00 AM - 10:00 AM',
    crowdLevel: 'medium',
    confidence: 87,
    factors: {
      weather: 'Clear skies, 75°F',
      events: ['Morning yoga class nearby'],
      historicalData: 'Historically 45% capacity'
    }
  },
  {
    timeSlot: '10:00 AM - 12:00 PM',
    crowdLevel: 'high',
    confidence: 94,
    factors: {
      weather: 'Sunny, 78°F',
      events: ['Tourist group bookings', 'School field trips'],
      historicalData: 'Historically 85% capacity'
    }
  },
  {
    timeSlot: '12:00 PM - 2:00 PM',
    crowdLevel: 'high',
    confidence: 89,
    factors: {
      weather: 'Sunny, 80°F',
      events: ['Lunch rush', 'Weekend visitors'],
      historicalData: 'Historically 90% capacity'
    }
  },
  {
    timeSlot: '2:00 PM - 4:00 PM',
    crowdLevel: 'medium',
    confidence: 91,
    factors: {
      weather: 'Partly cloudy, 79°F',
      events: ['Afternoon tour groups'],
      historicalData: 'Historically 60% capacity'
    }
  },
  {
    timeSlot: '4:00 PM - 6:00 PM',
    crowdLevel: 'low',
    confidence: 88,
    factors: {
      weather: 'Partly cloudy, 76°F',
      events: [],
      historicalData: 'Historically 25% capacity'
    }
  },
  {
    timeSlot: '6:00 PM - 8:00 PM',
    crowdLevel: 'low',
    confidence: 85,
    factors: {
      weather: 'Clear, 73°F - perfect for evening visits',
      events: [],
      historicalData: 'Historically 20% capacity'
    }
  }
];

export const parseCoordinates = (input: string): { lat: number; lng: number } | null => {
  const coordRegex = /^(-?\d+\.?\d*),\s*(-?\d+\.?\d*)$/;
  const match = input.match(coordRegex);
  
  if (match) {
    const lat = parseFloat(match[1]);
    const lng = parseFloat(match[2]);
    
    if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
      return { lat, lng };
    }
  }
  
  return null;
};