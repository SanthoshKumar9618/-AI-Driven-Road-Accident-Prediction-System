import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    try {
      const token = localStorage.getItem('saferoad_token');
      const storedUser = localStorage.getItem('saferoad_user');

      if (token && storedUser && storedUser !== 'undefined') {
        try {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } catch (parseError) {
          console.error('❌ Failed to parse user from localStorage:', parseError);
          localStorage.removeItem('saferoad_user');
          localStorage.removeItem('saferoad_token');
        }
      }
    } catch (err) {
      console.error('Auth init error:', err);
    }
  }, []);

  const login = (token, userData) => {
    try {
      localStorage.setItem('saferoad_token', token);
      localStorage.setItem('saferoad_user', JSON.stringify(userData));
      setUser(userData);
      setIsAuthenticated(true);
    } catch (err) {
      console.error('❌ Login error:', err);
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem('saferoad_token');
      localStorage.removeItem('saferoad_user');
      setUser(null);
      setIsAuthenticated(false);
    } catch (err) {
      console.error('❌ Logout error:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
