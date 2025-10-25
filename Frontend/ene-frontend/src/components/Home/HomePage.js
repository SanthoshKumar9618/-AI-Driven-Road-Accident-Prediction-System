import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, ShieldCheck, MapPin, AlertTriangle } from 'lucide-react';
import './HomePage.css'; // Import the CSS file

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      <div className="container">
        <div className="main-content">
          <div className="header-section">
            <h1 className="title">SafeRoadAI</h1>
            <p className="subtitle">
              Free, open-source road safety solution powered by AI. Drive safer with intelligent
              predictive analytics and real-time alerts.
            </p>
            <button className="get-started-btn" onClick={() => navigate('/login')}>
              Get Started
            </button>
          </div>

          <div className="features-grid">
            <FeatureCard
              icon={<MapPin className="icon indigo" />}
              title="Risk Mapping"
              description="AI-powered route risk analysis to identify potentially hazardous sections before you drive."
            />
            <FeatureCard
              icon={<AlertTriangle className="icon amber" />}
              title="Hotspot Detection"
              description="Identify accident-prone areas based on historical data, time, and weather conditions."
            />
            <FeatureCard
              icon={<ShieldCheck className="icon green" />}
              title="Smart Brake System"
              description="Anticipate dangerous zones and get timely alerts to slow down for enhanced safety."
            />
            <FeatureCard
              icon={<Car className="icon blue" />}
              title="Driver Scoring"
              description="Analyze driving patterns to provide personalized safety recommendations."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="feature-card">
      <div className="feature-content">
        <div className="icon-wrapper">{icon}</div>
        <h3 className="feature-title">{title}</h3>
        <p className="feature-description">{description}</p>
      </div>
    </div>
  );
};

export default HomePage;
