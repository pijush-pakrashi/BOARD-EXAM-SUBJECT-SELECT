import { useLanguage } from '../context/LanguageContext';
import '../styles/Navbar.css';

const LanguageSwitch = () => {
  const { currentLang, toggleLanguage } = useLanguage();
  return (
    <button className="lang-switch glow-effect" onClick={toggleLanguage}>
      <span className={currentLang === 'en' ? 'active' : ''}>EN</span>
      <span className="divider">/</span>
      <span className={currentLang === 'bn' ? 'active' : ''}>বাং</span>
    </button>
  );
};
export default LanguageSwitch;
