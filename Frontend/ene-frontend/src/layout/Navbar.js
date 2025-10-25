import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, AlertCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
 

  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();

  const navigate = useNavigate();
console.log("Navbar user:", user);
  const handleLogout = () => {
    logout();
    navigate('/login');
  };


  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <Link to="/dashboard" className="navbar-brand">
            <AlertCircle className="navbar-icon" />
            <span className="navbar-title">SafeRoadAI</span>
          </Link>
        </div>
        <div className="navbar-right">
          {user?.name ? (
  <>
    <span className="navbar-user">Welcome, {user.name}</span>
    <button onClick={handleLogout} className="navbar-logout">
      <LogOut className="logout-icon" /> Logout
    </button>
  </>
) : (
  <span className="navbar-user">Welcome!</span> // fallback if user.name is missing
)}
        </div>
        <button className="navbar-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      {isOpen && (
        <div className="navbar-mobile">
          {user && (
            <>
              <span>Welcome, {user.name}</span>
              <button onClick={handleLogout} className="navbar-logout">Logout</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;