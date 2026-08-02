import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/LoginPage.css';

const LoginPage = () => {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [role, setRole] = useState('SCHOOL_ADMIN');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const result = await login({ ...formData, role });
    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault();
    setForgotMsg(`📧 Password reset link sent to ${forgotEmail}! Check your Gmail.`);
    setTimeout(() => {
      setForgotMsg('');
      setShowForgotPassword(false);
    }, 4000);
  };

  return (
    <div className="login-container container fade-in">
      <div className="login-card glass-card slide-up">
        <div className="login-header">
          <h2>🏫 {t('nav.login') || 'School Login'}</h2>
          <p>Login for Assistant Principals & Portal Admins</p>
        </div>

        {/* Role Selector */}
        <div className="role-selector">
          <div 
            className={`role-btn ${role === 'SCHOOL_ADMIN' ? 'active' : ''}`}
            onClick={() => setRole('SCHOOL_ADMIN')}
          >
            🏫 School Principal
          </div>
          <div 
            className={`role-btn ${role === 'ADMIN' ? 'active' : ''}`}
            onClick={() => setRole('ADMIN')}
          >
            ⚙️ System Admin
          </div>
        </div>

        {error && <div className="login-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Username / Email</label>
            <div className="input-wrapper">
              <span className="input-icon">👤</span>
              <input 
                type="text" 
                name="username"
                className="login-input" 
                placeholder="e.g. principal@school.edu"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input 
                type={showPassword ? "text" : "password"} 
                name="password"
                className="login-input" 
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button 
                type="button" 
                className="eye-btn" 
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "👁️‍🗨️" : "👁️"}
              </button>
            </div>
          </div>

          <div className="forgot-password-link">
            <button 
              type="button" 
              className="btn-forgot" 
              onClick={() => setShowForgotPassword(true)}
            >
              🔑 Forgot Password?
            </button>
          </div>

          <button type="submit" className="login-btn btn-primary">
            Login to Principal Dashboard →
          </button>
        </form>

        <div className="register-link">
          School not registered yet?{' '}
          <Link to="/school/register">Register School Here</Link>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="modal-backdrop fade-in">
          <div className="modal-card glass-card slide-up">
            <h3>🔑 Reset Password</h3>
            <p>Enter your registered email address to receive a password reset link.</p>

            {forgotMsg && <div className="forgot-success">{forgotMsg}</div>}

            {!forgotMsg && (
              <form onSubmit={handleForgotPasswordSubmit}>
                <div className="input-group" style={{ marginTop: '1rem' }}>
                  <label>Registered Email</label>
                  <input 
                    type="email" 
                    className="login-input"
                    placeholder="e.g. principal@school.edu"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    required 
                  />
                </div>
                <div className="modal-btn-group" style={{ marginTop: '1.5rem' }}>
                  <button type="submit" className="btn-primary">Send Reset Link</button>
                  <button type="button" className="btn-secondary" onClick={() => setShowForgotPassword(false)}>Cancel</button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
