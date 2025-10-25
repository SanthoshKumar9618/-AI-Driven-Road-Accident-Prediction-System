// src/services/hotspotService.js
import API_BASE_URL from './config';

export const fetchHotspots = async (params = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/hotspots?${new URLSearchParams(params)}`);
    if (!response.ok) throw new Error(await response.text());
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Fetch error:', error);
    throw new Error('Failed to load hotspots');
  }
};

export const refreshHotspots = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/hotspots/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      }
    });

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || data.message || 'Refresh failed');
    }

    return data;
  } catch (error) {
    console.error('Refresh Error:', error);
    throw new Error(`Failed to refresh hotspots: ${error.message}`);
  }
};