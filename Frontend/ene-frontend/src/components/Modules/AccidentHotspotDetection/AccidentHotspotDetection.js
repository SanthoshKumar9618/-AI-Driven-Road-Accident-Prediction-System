// src/components/AccidentHotspotDetection.jsx
import React, { useState, useEffect, useCallback } from 'react';
import './HotspotDetector.css';
import { fetchHotspots, refreshHotspots } from '../../../services/hotspotService';

const AccidentHotspotDetection = () => {
  const [hotspots, setHotspots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    minSeverity: 0,
    maxAgeDays: 90,
    limit: 100
  });
  const [refreshLoading, setRefreshLoading] = useState(false);
  const [openRefreshDialog, setOpenRefreshDialog] = useState(false);
  const [refreshResult, setRefreshResult] = useState(null);
  const [locationDetails, setLocationDetails] = useState({});

  const loadHotspots = useCallback(async () => {
    const getLocationDetails = async (lat, lng) => {
      try {
        const cacheKey = `${lat.toFixed(4)},${lng.toFixed(4)}`;
        
        if (locationDetails[cacheKey]) {
          return locationDetails[cacheKey];
        }

        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=10`
        );
        
        if (!response.ok) throw new Error('Geocoding failed');
        
        const data = await response.json();
        const details = {
          city: data.address?.city || data.address?.town || data.address?.village || 'Unknown area',
          type: data.type || 'location',
          fullAddress: data.display_name || `${lat.toFixed(6)}, ${lng.toFixed(6)}`
        };

        setLocationDetails(prev => ({
          ...prev,
          [cacheKey]: details
        }));

        return details;
      } catch (error) {
        console.error('Geocoding error:', error);
        return {
          city: `${lat.toFixed(6)}, ${lng.toFixed(6)}`,
          type: 'coordinates',
          fullAddress: `${lat.toFixed(6)}, ${lng.toFixed(6)}`
        };
      }
    };

    try {
      setLoading(true);
      setError(null);
      const hotspotsData = await fetchHotspots(filters);
      
      const enhancedHotspots = await Promise.all(
        hotspotsData.map(async hotspot => {
          const details = await getLocationDetails(
            hotspot.latitude, 
            hotspot.longitude
          );
          return {
            ...hotspot,
            location_name: details.city,
            location_type: details.type,
            locationDetails: details
          };
        })
      );

      setHotspots(enhancedHotspots);
      
      if (hotspotsData.length === 0) {
        setError('No hotspots found with current filters');
      }
    } catch (err) {
      console.error('Error loading hotspots:', err);
      setError(err.message || 'Failed to load hotspots. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters, locationDetails]);

  useEffect(() => {
    loadHotspots();
  }, [loadHotspots]);

  const handleRefresh = async () => {
    try {
      setRefreshLoading(true);
      setError(null);
      const result = await refreshHotspots();
      setRefreshResult(result);
      await loadHotspots();
      setOpenRefreshDialog(false);
    } catch (err) {
      setError(err.message || 'Refresh failed. Please try again.');
    } finally {
      setRefreshLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const formatDate = (dateString) => {
    return dateString ? new Date(dateString).toLocaleString() : 'N/A';
  };

  return (
    <div className="hotspot-container">
      <h1>Accident Hotspots</h1>

      {error && (
        <div className={`alert ${error.includes('No hotspots') ? 'info' : 'error'}`}>
          {error}
        </div>
      )}

      {refreshResult && (
        <div className="alert success">
          Refresh successful! {refreshResult.message || 'Hotspots data updated.'}
        </div>
      )}

      <div className="filter-section">
        <h3>Filter Options</h3>
        <div className="filter-grid">
          <div className="filter-item">
            <label>
              Minimum Severity (0-100)
              <span className="help-text">Higher values show more dangerous areas</span>
            </label>
            <input
              type="range"
              name="minSeverity"
              min="0"
              max="100"
              step="1"
              value={filters.minSeverity}
              onChange={handleFilterChange}
            />
            <span className="value-display">{filters.minSeverity}</span>
          </div>

          <div className="filter-item">
            <label>
              Maximum Age (days)
              <span className="help-text">Only show recent hotspots (1-365 days)</span>
            </label>
            <input
              type="number"
              name="maxAgeDays"
              min="1"
              max="365"
              value={filters.maxAgeDays}
              onChange={handleFilterChange}
            />
          </div>

          <div className="filter-item">
            <label>
              Results Limit
              <span className="help-text">Number of hotspots to display (1-1000)</span>
            </label>
            <input
              type="number"
              name="limit"
              min="1"
              max="1000"
              value={filters.limit}
              onChange={handleFilterChange}
            />
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button
          onClick={loadHotspots}
          disabled={loading}
          className="primary"
        >
          {loading ? 'Loading...' : 'Apply Filters'}
        </button>
        <button
          onClick={() => setOpenRefreshDialog(true)}
          disabled={refreshLoading}
          className="secondary"
        >
          {refreshLoading ? 'Processing...' : 'Refresh Data'}
        </button>
      </div>

      {loading && hotspots.length === 0 ? (
        <div className="loading-indicator">
          <div className="spinner"></div>
          <p>Loading hotspot data...</p>
        </div>
      ) : hotspots.length > 0 ? (
        <div className="hotspot-table-container">
          <table className="hotspot-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Location</th>
                <th>Type</th>
                <th>Radius (km)</th>
                <th>Severity</th>
                <th>Accidents</th>
                <th>Last Updated</th>
              </tr>
            </thead>
            <tbody>
              {hotspots.map((hotspot) => (
                <tr key={hotspot.id}>
                  <td>{hotspot.id}</td>
                  <td>
                    <div className="location-cell">
                      <strong>{hotspot.location_name}</strong>
                      <span className="coordinates">
                        {hotspot.locationDetails.fullAddress}
                      </span>
                    </div>
                  </td>
                  <td>{hotspot.location_type}</td>
                  <td>{hotspot.radius.toFixed(2)}</td>
                  <td className={`severity-${Math.floor(hotspot.severity/20)}`}>
                    {hotspot.severity.toFixed(1)}
                  </td>
                  <td>{hotspot.count}</td>
                  <td>{formatDate(hotspot.updated)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-results">
          No hotspots found matching your criteria
        </div>
      )}

      {openRefreshDialog && (
        <div className="dialog-overlay">
          <div className="dialog">
            <h3>Confirm Hotspot Refresh</h3>
            <p>This will analyze recent accidents and update all hotspot data.</p>
            <p>This process may take several minutes.</p>
            <div className="dialog-actions">
              <button onClick={() => setOpenRefreshDialog(false)}>Cancel</button>
              <button 
                onClick={handleRefresh}
                disabled={refreshLoading}
                className="warning"
              >
                {refreshLoading ? 'Processing...' : 'Confirm Refresh'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccidentHotspotDetection;