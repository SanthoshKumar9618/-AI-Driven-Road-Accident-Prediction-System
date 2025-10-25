import API_BASE_URL from "./config.js";

// Cache brake status to minimize API calls
let cachedStatus = {
  brake_required: false,
  lastUpdated: null
};

// Throttle status checks to once per second
const getBrakeStatus = async () => {
  const now = Date.now();
  if (!cachedStatus.lastUpdated || (now - cachedStatus.lastUpdated) > 1000) {
    try {
      const response = await fetch(`${API_BASE_URL}api/smart-brake/status`);
      const data = await response.json();
      cachedStatus = {
        brake_required: data.brake_required,
        lastUpdated: now
      };
    } catch (error) {
      console.error("Brake status check failed:", error);
    }
  }
  return cachedStatus.brake_required;
};

const triggerManualBrake = async (duration = 5) => {
  try {
    const response = await fetch(`${API_BASE_URL}api/smart-brake/manual-trigger`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ duration }),
    });
    return await response.json();
  } catch (error) {
    console.error("Manual trigger failed:", error);
    return { status: "error", message: error.message };
  }
};

// For real-time monitoring (WebSocket/Polling)
const initBrakeMonitor = (callback, interval = 1000) => {
  const monitor = async () => {
    const status = await getBrakeStatus();
    callback(status);
  };
  
  // Initial call
  monitor();
  
  // Set up periodic checking
  const intervalId = setInterval(monitor, interval);
  
  // Cleanup function
  return () => clearInterval(intervalId);
};

const brakeService = {
  getStatus: getBrakeStatus,
  trigger: triggerManualBrake,
  initMonitor: initBrakeMonitor
};

export default brakeService;