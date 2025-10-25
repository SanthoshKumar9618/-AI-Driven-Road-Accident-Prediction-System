import React, { useState, useEffect } from 'react';
import './LoginScreen.css';
import { useNavigate } from 'react-router-dom';
import { login_user } from '../../services/LoginApi';
import { useAuth } from '../../context/AuthContext'; // ✅ Correct path
import background from '../../assets/bag.png'; // ✅ Your background

function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e) => {
  e.preventDefault();
  if (!isFormValid) return;

  const result = await login_user(email, password);
  console.log('🧪 Login result:', result);

  if (result.success) {
    const user = result.data.data; // ✅ Extract the actual user object
    login('dummy-token', user);    // ✅ Use a dummy token
    navigate('/dashboard');
  } else {
    alert(result.error || 'Login failed');
  }
};

  return (
    <div className="login-container" style={{ backgroundImage: `url(${background})` }}>
      <div className="login-card">
        <h1 className="login-title">Safe Road AI</h1>
        <p className="login-subtitle">Login to your account</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="example@ene.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="login-options">
            <label>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
              />
              Remember Me
            </label>
            <a href="/forgot-password">Forgot Password?</a>
          </div>

          <button type="submit" disabled={!isFormValid}>Login</button>
        </form>

        <p className="register-link">
          New User? <span onClick={() => navigate('/register')}>Register here</span>
        </p>
      </div>
    </div>
  );
}

export default LoginScreen;
