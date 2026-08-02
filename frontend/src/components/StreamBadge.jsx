import { useLanguage } from '../context/LanguageContext';
import '../styles/StreamBadge.css';

const StreamBadge = ({ percentage }) => {
  const { t } = useLanguage();
  
  let stream = 'notEligible';
  let className = 'badge-red';
  let icon = '❌';

  if (percentage >= 90) {
    stream = 'science';
    className = 'badge-purple';
    icon = '🔬';
  } else if (percentage >= 80) {
    stream = 'commerce';
    className = 'badge-green';
    icon = '📊';
  } else if (percentage >= 60) {
    stream = 'arts';
    className = 'badge-orange';
    icon = '🎨';
  }

  return (
    <div className={`stream-badge ${className} glow-effect fade-in`}>
      <span className="stream-icon">{icon}</span>
      <span className="stream-name">{t(`streams.${stream}`)}</span>
    </div>
  );
};
export default StreamBadge;
