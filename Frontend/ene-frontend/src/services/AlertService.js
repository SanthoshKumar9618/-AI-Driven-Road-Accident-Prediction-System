import API_BASE_URL from './config';

export const fetchAlerts = async (driverId = 'default_driver') => {
  try {
    const response = await fetch(`${API_BASE_URL}api/alerts?driver_id=${driverId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return {
      alerts: data.alerts || [],
      model_info: data.model_info || null,
      driver_id: data.driver_id
    };
  } catch (error) {
    console.error('Error fetching alerts:', error);
    throw error;
  }
};

export const getDriverContext = () => {
  // In a real app, this might come from user session or GPS
  return {
    driverId: 'driver_' + Math.floor(Math.random() * 1000),
    currentLocation: 'Simulated Location'
  };
};