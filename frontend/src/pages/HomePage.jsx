import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import '../styles/HomePage.css';

const HomePage = () => {
  const { t } = useLanguage();

  return (
    <div className="home-page fade-in">
      <section className="hero">
        <div className="container">
          <h1 className="gradient-text slide-up">{t('home.title')}</h1>
          <p className="hero-subtitle slide-up">{t('home.subtitle')}</p>
          <p className="hero-desc slide-up">{t('home.description')}</p>
          <div className="hero-buttons slide-up">
            <Link to="/register" className="btn-primary glow-effect">
              {t('home.studentCTA')}
            </Link>
            <Link to="/school/register" className="btn-secondary glow-effect">
              {t('home.schoolCTA')}
            </Link>
          </div>
        </div>
      </section>

      <section className="features container">
        <div className="feature-grid">
          {['sectionAllocation', 'autoPercentage', 'qrPayment', 'cyberSafe', 'govtPrivate', 'polytechnic'].map((feat, idx) => (
            <div key={idx} className="feature-card glass-card glow-effect fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="feature-icon">✨</div>
              <h3>{t(`home.features.${feat}.title`)}</h3>
              <p>{t(`home.features.${feat}.desc`)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="stats-section glass-card container">
        <div className="stat-box">
          <h2 className="gradient-text">1000+</h2>
          <p>{t('home.stats.schools')}</p>
        </div>
        <div className="stat-box">
          <h2 className="gradient-text">50,000+</h2>
          <p>{t('home.stats.students')}</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
