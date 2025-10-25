import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  Map,
  AlertTriangle,
  Activity,
  AlertCircle,
 
  MessageSquare,
  Info,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Shield
} from 'lucide-react';
import './Sideb.css';

const Sideb = () => {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { to: '/dashboard', text: 'Dashboard', icon: <LayoutDashboard /> },
    { to: '/risk-mapping', text: 'Risk Mapping', icon: <Map /> },
    { to: '/accident-hotspot-detection', text: 'Hotspot Detector', icon: <AlertTriangle /> }, // <-- **THIS IS THE FIX!**
    { to: '/smart-brake', text: 'Smart Brake', icon: <Shield /> },
    { to: '/driver-score', text: 'Driver Score', icon: <Activity /> },
    { to: '/alerts', text: 'Alerts', icon: <AlertCircle /> },
    
    { to: '/feedback', text: 'Crowd Feedback', icon: <MessageSquare /> },
    { to: '/about', text: 'About', icon: <Info /> }
  ];

  
    return (
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <button onClick={() => setCollapsed(!collapsed)} className="sidebar-toggle">
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </button>
        </div>
        <nav className="sidebar-nav">
          <ul>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? 'active' : ''}`
                  }
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  {!collapsed && <span>{item.text}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    );
  };
  
  export default Sideb;
