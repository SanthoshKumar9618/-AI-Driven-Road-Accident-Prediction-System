// src/App.js
import './App.css';
import './App.module.css';
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Layout from './layout/Layout';
import LoginScreen from './pages/Login/LoginScreen';
import RegisterScreen from './pages/Register/RegisterScreen';
import HomePage from './components/Home/HomePage';
import Dashboard from './components/Dashboard/Dashboard';
import PredictiveRiskMapping from './components/Modules/PredictiveRiskMapping/PredictiveRiskMapping';
import AccidentHotspotDetection from './components/Modules/AccidentHotspotDetection/AccidentHotspotDetection';
import SmartBrakeTriggerSystem from './components/Modules/SmartBrakeTriggerSystem/SmartBrakeTriggerSystem';
import DriverScoreModule from './components/Modules/DriverScoreModule/DriverScoreModule';
import AutomatedAlertSystem from './components/Modules/AutomatedAlertSystem/AutomatedAlertSystem';

import CrowdFeedbackCollection from './components/Modules/CrowdFeedbackCollection/CrowdFeedbackCollection';
import About from './components/Modules/About/About'
import Footer from './components/Footer/Footer';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { useAuth } from './context/AuthContext';

// Private route wrapper
const PrivateRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/register" element={<RegisterScreen />} />

        {/* Private Routes with Layout wrapper */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Layout />
            </PrivateRoute>
          }
        >
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="risk-mapping" element={<PredictiveRiskMapping />} />
          <Route path="accident-hotspot-detection" element={<AccidentHotspotDetection />} />
          <Route path="smart-brake" element={<SmartBrakeTriggerSystem />} />
          <Route path="driver-score" element={<DriverScoreModule />} />
          <Route path="alerts" element={<AutomatedAlertSystem />} />
          
          <Route path="feedback" element={<CrowdFeedbackCollection />} />
          <Route path="about" element={<About/>} />
        </Route>

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer />
      <ToastContainer position="top-right" />
    </>
  );
}

export default App;
