import React, { useState, useEffect } from 'react';
import brakeService from '../../../services/brakeService';
import './SmartBrake.css';

const SmartBrakeTriggerSystem = () => {
  const [brakeStatus, setBrakeStatus] = useState(false);
  const [responseTime, setResponseTime] = useState(0);
  const [triggerHistory, setTriggerHistory] = useState([]);
  const [duration, setDuration] = useState(5);

  // Real-time status monitoring
  useEffect(() => {
    const cleanup = brakeService.initMonitor((status) => {
      const startTime = Date.now();
      setBrakeStatus(status);
      setResponseTime(Date.now() - startTime);
    }, 1000);
    
    return cleanup;
  }, []);

  const triggerBrake = async () => {
    const startTime = Date.now();
    const result = await brakeService.trigger(duration);
    
    if (result.status === 'success') {
      setTriggerHistory(prev => [
        ...prev.slice(-4),
        { 
          time: new Date().toLocaleTimeString(),
          duration: result.duration_sec 
        }
      ]);
      setResponseTime(Date.now() - startTime);
    }
  };

  return (
    <div className="smart-brake-container">
      <header className="smart-brake-header">
        <h1 className="smart-brake-title">Smart Brake Control System</h1>
        <div className="status-indicator">
          System Status: <span className={`status-label ${brakeStatus ? 'active' : 'inactive'}`}>
            {brakeStatus ? 'ACTIVE' : 'STANDBY'}
          </span>
        </div>
      </header>

      <div className="dashboard-container">
        <div className={`alert-display ${brakeStatus ? 'warning' : 'normal'}`}>
          {brakeStatus ? (
            <>
              <div className="pulse-indicator"></div>
              <h2 className="alert-heading">BRAKE REQUIRED!</h2>
              <p className="alert-message">Vehicle detected in proximity</p>
            </>
          ) : (
            <>
              <h2 className="normal-heading">System Normal</h2>
              <p className="normal-message">No obstacles detected</p>
            </>
          )}
        </div>

        <div className="control-panel">
          <h3 className="panel-title">Manual Trigger</h3>
          <div className="input-group">
            <label className="input-label">Duration (seconds):</label>
            <input 
              type="number" 
              className="duration-input"
              value={duration}
              onChange={(e) => setDuration(Math.max(1, e.target.value))}
              min="1"
            />
          </div>
          <button 
            onClick={triggerBrake}
            className="trigger-btn"
          >
            Simulate Vehicle Detection
          </button>
        </div>

        <div className="metrics-panel">
          <h3 className="metrics-title">System Metrics</h3>
          <p className="response-time">API Response Time: <strong>{responseTime}ms</strong></p>
          
          <div className="history-log">
            <h4 className="history-title">Recent Triggers:</h4>
            {triggerHistory.length > 0 ? (
              <ul className="history-list">
                {triggerHistory.map((item, i) => (
                  <li key={i} className="history-item">
                    {item.time} - Duration: {item.duration}s
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-history">No recent triggers</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartBrakeTriggerSystem;