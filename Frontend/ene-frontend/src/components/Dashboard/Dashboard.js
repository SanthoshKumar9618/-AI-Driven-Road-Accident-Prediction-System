import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Map,
  AlertTriangle,
  Activity,
  AlertCircle,
  Volume2,
  MessageSquare,
  ShieldCheck,
  Car
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const modules = [
    {
      title: 'Predictive Risk Mapping',
      description: 'Plan safer routes with AI-powered risk analysis.',
      icon: <Map className="icon" />,
      path: '/risk-mapping',
      color: 'blue'
    },
    {
      title: 'Accident Hotspot Detector',
      description: 'Identify high-risk areas based on historical data.',
      icon: <AlertTriangle className="icon" />,
      path: '/accident-hotspot-detection',
      color: 'amber'
    },
    {
      title: 'Smart Brake Trigger',
      description: 'Get alerts for potential brake zones ahead.',
      icon: <ShieldCheck className="icon" />,
      path: '/smart-brake',
      color: 'green'
    },
    {
      title: 'Driver Score Analysis',
      description: 'Analyze your driving patterns for safer habits.',
      icon: <Activity className="icon" />,
      path: '/driver-score',
      color: 'purple'
    },
    {
      title: 'Safety Alerts',
      description: 'Receive custom safety alerts based on conditions.',
      icon: <AlertCircle className="icon" />,
      path: '/alerts',
      color: 'red'
    },
    
    {
      title: 'Crowd Feedback',
      description: 'Report and view road hazards from the community.',
      icon: <MessageSquare className="icon" />,
      path: '/feedback',
      color: 'teal'
    },
    {
      title: 'About SafeRoadAI',
      description: 'Learn more about our mission and technology.',
      icon: <Car className="icon" />,
      path: '/about',
      color: 'gray'
    }
  ];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{greeting}, {user?.name || 'User'}</h1>
        <p>Welcome to SafeRoadAI - your intelligent road safety companion.</p>
      </div>

      <div className="dashboard-grid">
        {modules.map((module, index) => (
          <Link key={index} to={module.path} className="dashboard-link">
            <div className="dashboard-card">
              <div className={`dashboard-card-header ${module.color}`}>
                <div className="icon-wrapper">{module.icon}</div>
              </div>
              <div className="dashboard-card-body">
                <h3>{module.title}</h3>
                <p>{module.description}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="dashboard-tip">
        <h2>Safety Tip of the Day</h2>
        <p>
          Maintain a 3-second following distance in good conditions, and increase to 5+ seconds in adverse weather.
          This simple practice can significantly reduce your risk of rear-end collisions.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
