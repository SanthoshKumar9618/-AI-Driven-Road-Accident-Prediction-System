import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import MapComponent from '../../Maps/MapComponent';
import { getCoordinates, calculateRoute } from '../../../services/mapService';
import './RiskMapping.css';

const PredictiveRiskMapping = () => {
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [sourceCoords, setSourceCoords] = useState(null);
  const [destCoords, setDestCoords] = useState(null);
  const [routeData, setRouteData] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Debounced effect for source address geocoding
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (source.trim().length > 3) {
        try {
          const coords = await getCoordinates(source);
          setSourceCoords(coords);
          setError('');
        } catch (err) {
          console.error('Source coordinates error:', err);
          setSourceCoords(null);
          setError('Could not find source location. Please try a different address.');
        }
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [source]);

  // Debounced effect for destination address geocoding
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (destination.trim().length > 3) {
        try {
          const coords = await getCoordinates(destination);
          setDestCoords(coords);
          setError('');
        } catch (err) {
          console.error('Destination coordinates error:', err);
          setDestCoords(null);
          setError('Could not find destination location. Please try a different address.');
        }
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [destination]);

  const handleShowRoute = async () => {
    if (!sourceCoords || !destCoords) {
      setError('Please enter valid source and destination addresses');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await calculateRoute(sourceCoords, destCoords);
      
      // Check if response contains route data
      if (!response || !response.route) {
        throw new Error('Invalid route data received from server');
      }

      setRouteData(response.route);
      
      setRouteInfo({
        distance: response.distance,
        duration: Math.ceil(response.duration), // Round up to nearest minute
        riskLevel: response.riskLevel,
        riskColor: response.riskColor
      });
    } catch (err) {
      console.error('Route calculation error:', err);
      setError(err.message || 'Failed to calculate route. Please try different locations.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="heading">Predictive Risk Mapping</h1>
        <div className="input-grid">
          <div className="input-group">
            <label htmlFor="source">Source Address</label>
            <div className="input-icon">
              <Search size={16} />
              <input
                id="source"
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Enter source address"
                disabled={isLoading}
              />
            </div>
            {sourceCoords && (
              <small>Coordinates: {sourceCoords[0].toFixed(4)}, {sourceCoords[1].toFixed(4)}</small>
            )}
          </div>
          <div className="input-group">
            <label htmlFor="destination">Destination Address</label>
            <div className="input-icon">
              <Search size={16} />
              <input
                id="destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Enter destination address"
                disabled={isLoading}
              />
            </div>
            {destCoords && (
              <small>Coordinates: {destCoords[0].toFixed(4)}, {destCoords[1].toFixed(4)}</small>
            )}
          </div>
        </div>

        <div className="button-center">
          <button 
            onClick={handleShowRoute} 
            disabled={isLoading || !source || !destination || !sourceCoords || !destCoords}
          >
            {isLoading ? 'Calculating...' : 'Show Route'}
          </button>
        </div>

        {error && <div className="error-box">{error}</div>}
      </div>

      <div className="route-layout">
        <div className="map-box">
          <MapComponent 
            sourceCoords={sourceCoords} 
            destCoords={destCoords} 
            routeData={routeData} 
          />
        </div>
        <div className="info-box">
          <h2>Route Information</h2>
          {routeInfo ? (
            <div>
              <p><strong>Distance:</strong> {routeInfo.distance.toFixed(1)} km</p>
              <p><strong>Estimated Time:</strong> {routeInfo.duration} minutes</p>
              <p>
                <strong>Risk Assessment:</strong>{' '}
                <span style={{ color: routeInfo.riskColor }}>
                  {routeInfo.riskLevel} Risk
                </span>
              </p>
              <div className="tip-box">
                <strong>Safety Recommendations</strong>
                <p>
                  {routeInfo.riskLevel === 'Low' && 
                    '✅ Route appears safe for travel. Maintain regular caution.'}
                  {routeInfo.riskLevel === 'Medium' && 
                    '⚠️ Moderate risk detected. Exercise increased caution.'}
                  {routeInfo.riskLevel === 'High' && 
                    '🚨 High-risk route detected! Consider alternative routes.'}
                </p>
              </div>
            </div>
          ) : (
            <p>Enter addresses and click "Show Route" to view risk details.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictiveRiskMapping;