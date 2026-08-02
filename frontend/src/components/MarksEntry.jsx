import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/MarksEntry.css';

const defaultSubjects = ['bengali', 'english', 'math', 'physicalScience', 'lifeScience', 'history', 'geography', 'optional'];

const MarksEntry = ({ onMarksChange }) => {
  const { t } = useLanguage();
  const [marks, setMarks] = useState(
    defaultSubjects.reduce((acc, subj) => ({ ...acc, [subj]: '' }), {})
  );

  const handleChange = (subject, value) => {
    const numValue = value === '' ? '' : Number(value);
    if (value === '' || (numValue >= 0 && numValue <= 100)) {
      setMarks(prev => ({ ...prev, [subject]: numValue }));
    }
  };

  const totalObtained = Object.values(marks).reduce((sum, val) => sum + (Number(val) || 0), 0);
  const totalFull = defaultSubjects.length * 100;
  const filledCount = Object.values(marks).filter(v => v !== '').length;
  const isComplete = filledCount === defaultSubjects.length;
  const percentage = isComplete ? ((totalObtained / totalFull) * 100).toFixed(2) : '0.00';

  useEffect(() => {
    if (onMarksChange) {
      onMarksChange({
        marks,
        total: totalObtained,
        fullTotal: totalFull,
        percentage: isComplete ? Number(percentage) : 0
      });
    }
  }, [marks]);

  return (
    <div className="marks-entry glass-card">
      <h3 className="mb-4">{t('student.marksSection')}</h3>
      <div className="marks-grid">
        {defaultSubjects.map(subject => (
          <div key={subject} className="mark-input-group">
            <label>{t(`subjects.${subject}`)}</label>
            <div className="input-wrapper">
              <input
                type="number"
                min="0"
                max="100"
                value={marks[subject]}
                onChange={(e) => handleChange(subject, e.target.value)}
                placeholder="0-100"
              />
              <span className="full-marks">/ 100</span>
            </div>
          </div>
        ))}
      </div>
      <div className="marks-summary">
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${isComplete ? percentage : 0}%` }}></div>
        </div>
        <div className="summary-text">
          <span className="total-text">Total: {totalObtained} / {totalFull}</span>
          <span className="percentage-text gradient-text">
            {isComplete ? `${percentage}%` : '---%'}
          </span>
        </div>
      </div>
    </div>
  );
};
export default MarksEntry;
