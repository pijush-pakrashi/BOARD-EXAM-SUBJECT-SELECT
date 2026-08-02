import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import LanguageSwitch from './LanguageSwitch';
import '../styles/Navbar.css';

const Navbar = () => {
  const { t } = useLanguage();
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar glass-card">
      <div className="nav-container container">
        <Link to="/" className="nav-logo">
          🎓 <span className="gradient-text">Board Exam Portal</span>
        </Link>

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
            {t('nav.home')}
          </Link>
          <Link to="/register" className={`nav-link ${isActive('/register') ? 'active' : ''}`}>
            💻 {t('nav.studentAdmission')}
          </Link>
          <Link to="/school/register" className={`nav-link ${isActive('/school/register') ? 'active' : ''}`}>
            🏫 {t('nav.schoolRegistration')}
          </Link>
          <Link to="/admin" className={`nav-link ${isActive('/admin') ? 'active' : ''}`}>
            📊 {t('nav.adminDashboard')}
          </Link>
        </div>

        <div className="nav-actions">
          <LanguageSwitch />
          {isAuthenticated ? (
            <button className="btn-secondary" onClick={logout}>{t('nav.logout')}</button>
          ) : (
            <Link to="/login" className="btn-primary">🏫 {t('nav.login')}</Link>
          )}
          <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
