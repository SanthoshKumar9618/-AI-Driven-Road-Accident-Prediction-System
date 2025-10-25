// services/mapService.js
import API_BASE_URL from "./config.js";

// Cache for storing geocoding results to reduce API calls
const geocodeCache = new Map();

/**
 * Fetches coordinates for a given address
 * @param {string} address - The address to geocode
 * @returns {Promise<[number, number]>} - Array of [longitude, latitude]
 * @throws {Error} - If the request fails or address is invalid
 */
export const getCoordinates = async (address) => {
  // Check cache first
  if (geocodeCache.has(address)) {
    return geocodeCache.get(address);
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/risk/coordinates`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ address }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    if (!data.coordinates) {
      throw new Error('Invalid coordinates received from server');
    }

    // Cache the result
    geocodeCache.set(address, data.coordinates);
    return data.coordinates;

  } catch (err) {
    console.error('Coordinates fetch error:', err);
    throw new Error(`Failed to get coordinates: ${err.message}`);
  }
};

/**
 * Calculates route between two points with risk assessment
 * @param {[number, number]} sourceCoords - [longitude, latitude] of start point
 * @param {[number, number]} destCoords - [longitude, latitude] of end point
 * @returns {Promise<RouteData>} - Route information with risk assessment
 * @throws {Error} - If the request fails
 */
export const calculateRoute = async (sourceCoords, destCoords) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/risk/calculate-route`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        source: sourceCoords,
        destination: destCoords
      }),
    });

    const data = await response.json();
    
    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Route calculation failed');
    }

    // Ensure all required fields exist
    if (!data.distance || !data.duration) {
      throw new Error('Incomplete route data received');
    }

    return {
      route: data.route || null,
      distance: data.distance,
      duration: data.duration,
      riskLevel: data.riskLevel || 'Medium',
      riskColor: data.riskColor || '#F59E0B',
      riskScore: data.riskScore || 0.5
    };

  } catch (err) {
    console.error('Route calculation error:', err);
    throw new Error(`Failed to calculate route: ${err.message}`);
  }
};

/**
 * Reverse geocodes coordinates to address (optional)
 * @param {[number, number]} coords - [longitude, latitude]
 * @returns {Promise<string>} - Place name or coordinates as fallback
 */
const reverseGeocode = async (coords) => {
  const cacheKey = `${coords[0]},${coords[1]}`;
  
  if (geocodeCache.has(cacheKey)) {
    return geocodeCache.get(cacheKey);
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/reverse_geocode`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ coordinates: coords }),
    });

    if (!response.ok) {
      throw new Error(`Reverse geocoding failed with status ${response.status}`);
    }

    const data = await response.json();
    const address = data.address || `${coords[0]}, ${coords[1]}`;
    
    // Cache the result
    geocodeCache.set(cacheKey, address);
    return address;

  } catch (err) {
    console.error('Reverse geocoding error:', err);
    return `${coords[0]}, ${coords[1]}`; // Fallback to coordinates
  }
};