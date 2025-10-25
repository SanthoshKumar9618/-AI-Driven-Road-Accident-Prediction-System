import React, { useState, useEffect ,useCallback} from 'react';
import './AutomatedAlertSystem.css';
import { fetchAlerts, getDriverContext } from '../../../services/AlertService';

const AutomatedAlertSystem = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastFetched, setLastFetched] = useState(null);
  const [fetchInterval, setFetchInterval] = useState(10000);
  const [mlModelInfo, setMlModelInfo] = useState({
    version: '1.2.0',
    accuracy: '94.2%',
    features: [],
    lastTrained: '2023-11-20'
  });
  const [driverContext, setDriverContext] = useState(null);

  // Memoize the fetch function to prevent unnecessary recreations
  const fetchAlertsData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Get current driver ID (either existing or new)
      const currentDriverId = driverContext?.driverId || getDriverContext().driverId;
      
      const data = await fetchAlerts(currentDriverId);
      
      // Only update state if data has actually changed
      setAlerts(prevAlerts => 
        JSON.stringify(prevAlerts) === JSON.stringify(data.alerts || [])
          ? prevAlerts
          : data.alerts || []
      );
      
      if (data.model_info) {
        setMlModelInfo(prev => ({
          ...prev,
          ...data.model_info
        }));
      }
      
      setLastFetched(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message);
      console.error('Error fetching alerts:', err);
    } finally {
      // Add slight delay to prevent rapid state flipping
      setTimeout(() => setLoading(false), 300);
    }
  }, [driverContext?.driverId]);

  useEffect(() => {
    // Initialize driver context once
    if (!driverContext) {
      setDriverContext(getDriverContext());
    }

    // Initial fetch
    fetchAlertsData();

    // Set up interval
    const intervalId = setInterval(fetchAlertsData, fetchInterval);
    
    // Cleanup function
    return () => {
      clearInterval(intervalId);
    };
  }, [fetchInterval, fetchAlertsData]); // Added fetchAlertsData to dependencies

  const handleRefresh = () => {
    fetchAlertsData();
  };

  const handleIntervalChange = (e) => {
    setFetchInterval(Number(e.target.value));
  };

  const getStatusText = () => {
    if (loading) return 'Analyzing road conditions...';
    if (error) return 'System Error';
    return 'ML Model Active';
  };

  const formatTimestamp = (isoString) => {
    return new Date(isoString).toLocaleString();
  };

  const renderConfidenceIndicator = (confidence) => {
    const percentage = Math.min(100, Math.max(0, confidence * 100));
    return (
      <div className="confidence-meter">
        <div 
          className="confidence-fill" 
          style={{ width: `${percentage}%` }}
        ></div>
        <span className="confidence-text">{percentage.toFixed(1)}%</span>
      </div>
    );
  };

  return (
    <div className="alert-system-container">
      <h1 className="system-title">AI-Driven Road Accident Prevention System</h1>
      
      {driverContext && (
        <div className="driver-context">
          <h2>Driver Context</h2>
          <p><strong>Driver ID:</strong> {driverContext.driverId}</p>
          <p><strong>Current Location:</strong> {driverContext.currentLocation}</p>
        </div>
      )}

      <div className="ml-model-panel">
        <h2>Machine Learning Model</h2>
        <div className="model-stats">
          <div>
            <span className="stat-label">Version:</span> 
            <span className="stat-value">{mlModelInfo.version}</span>
          </div>
          <div>
            <span className="stat-label">Accuracy:</span> 
            <span className="stat-value">{mlModelInfo.accuracy}</span>
          </div>
          <div>
            <span className="stat-label">Last Trained:</span> 
            <span className="stat-value">{mlModelInfo.lastTrained}</span>
          </div>
        </div>
        <div className="features-list">
          <h3>Active Features:</h3>
          <ul>
            {mlModelInfo.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="control-panel">
        <h2>Real-time Monitoring</h2>
        <div className="status-display">
          <p><strong>System Status:</strong> <span className={`status-text ${error ? 'error' : ''}`}>{getStatusText()}</span></p>
          <p><strong>Last Updated:</strong> {lastFetched || 'Never'}</p>
        </div>
        
        <div className="interval-control">
          <label htmlFor="interval-slider">
            Analysis Frequency: {fetchInterval / 1000} seconds
          </label>
          <input
            id="interval-slider"
            type="range"
            min="1000"
            max="10000"
            step="1000"
            value={fetchInterval}
            onChange={handleIntervalChange}
          />
        </div>
        
        <button 
          className="refresh-button"
          onClick={handleRefresh}
          disabled={loading}
        >
          {loading ? 'Analyzing...' : 'Run Analysis Now'}
        </button>
      </div>
      
      <div className="alerts-container">
        {loading && alerts.length === 0 ? (
          <p className="loading-message">Initializing ML model and analyzing roads...</p>
        ) : error ? (
          <p className="error-message">System Error: {error}</p>
        ) : alerts.length === 0 ? (
          <p className="no-alerts-message">No risks detected. Roads are safe.</p>
        ) : (
          alerts.map(alert => (
            <div 
              key={alert.id} 
              className={`alert-card severity-${alert.severity.toLowerCase()}`}
            >
              <div className="alert-header">
                <h3>Risk Prediction #{alert.id}</h3>
                <span className="severity-badge">{alert.severity}</span>
              </div>
              <div className="alert-body">
                <p><strong>Location:</strong> {alert.location}</p>
                <p><strong>Detection Time:</strong> {formatTimestamp(alert.timestamp)}</p>
                <p><strong>ML Confidence:</strong> {renderConfidenceIndicator(alert.confidence)}</p>
                <p><strong>Predicted Risk Factors:</strong> {alert.predictedCause}</p>
                <p><strong>Preventive Actions:</strong> {alert.recommendedAction}</p>
                {alert.modelInsights && (
                  <div className="model-insights">
                    <h4>Model Insights:</h4>
                    <p>{alert.modelInsights}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AutomatedAlertSystem;