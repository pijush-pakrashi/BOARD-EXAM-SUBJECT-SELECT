import { useLanguage } from '../context/LanguageContext';
import '../styles/Footer.css';

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="footer glass-card">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>🎓 <span className="gradient-text">Board Exam Portal</span></h3>
            <p className="disclaimer">{t('home.footer.disclaimer')}</p>
          </div>
          <div className="footer-col">
            <h4>{t('home.footer.about')}</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>{t('home.footer.contact')}</h4>
            <ul>
              <li>Email: support@boardexam.gov</li>
              <li>Phone: +91 1800 123 4567</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t('home.footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
