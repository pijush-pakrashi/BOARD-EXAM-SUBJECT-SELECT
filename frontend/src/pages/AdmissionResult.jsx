import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import StreamBadge from '../components/StreamBadge';
import QRCodePayment from '../components/QRCodePayment';
import '../styles/AdmissionResult.css';

const mockResult = {
  id: 'REG-2023-8942',
  studentName: 'Sourav Ganguly',
  admitCard: 'WBBSE-45892',
  rollNumber: '23B901',
  schoolName: 'Kolkata Boys High School',
  percentage: 86.5,
  stream: 'Commerce',
  marks: [
    { subject: 'Bengali', fullMarks: 100, obtained: 85 },
    { subject: 'English', fullMarks: 100, obtained: 82 },
    { subject: 'Mathematics', fullMarks: 100, obtained: 91 },
    { subject: 'Physical Science', fullMarks: 100, obtained: 88 },
    { subject: 'Life Science', fullMarks: 100, obtained: 89 },
    { subject: 'History', fullMarks: 100, obtained: 78 },
    { subject: 'Geography', fullMarks: 100, obtained: 92 }
  ]
};

const AdmissionResult = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const [showPayment, setShowPayment] = useState(false);
  const [upgraded, setUpgraded] = useState(false);
  
  // In a real app, fetch data using the id parameter
  const data = mockResult;

  const handlePrint = () => {
    window.print();
  };

  const handlePaymentSuccess = (transactionId) => {
    setShowPayment(false);
    setUpgraded(true);
    // In a real app, trigger a re-fetch of the updated data here
  };

  const totalObtained = data.marks.reduce((sum, m) => sum + m.obtained, 0);
  const totalFull = data.marks.reduce((sum, m) => sum + m.fullMarks, 0);
  
  const currentStream = upgraded ? 'Science' : data.stream;
  const isEligibleForUpgrade = !upgraded && data.percentage >= 85 && data.percentage < 90;

  return (
    <div className="result-page-container fade-in">
      <div className="certificate-card" id="printable-certificate">
        <div className="result-header">
          <div className="student-info">
            <h2>{data.studentName}</h2>
            <h4 className="school-name">🏫 {data.schoolName}</h4>
            <div className="meta-info">
              <div className="meta-item">
                <strong>{t('result.reg_no') || 'Registration No'}:</strong> {data.id}
              </div>
              <div className="meta-item">
                <strong>{t('result.admit_card') || 'Admit Card'}:</strong> {data.admitCard}
              </div>
              <div className="meta-item">
                <strong>{t('result.roll_no') || 'Roll No'}:</strong> {data.rollNumber}
              </div>
            </div>
          </div>
          
          <div className="score-display">
            <div className="circular-percentage" style={{'--p': `${data.percentage}%`}}>
              <span>{data.percentage}%</span>
            </div>
            <StreamBadge stream={currentStream} large={true} />
            {upgraded && (
              <div style={{color: '#28a745', fontSize: '12px', marginTop: '10px', fontWeight: 'bold'}}>
                ✓ UPGRADED
              </div>
            )}
          </div>
        </div>

        <div className="marks-table-container">
          <h3 style={{color: '#fff', marginBottom: '15px'}}>{t('result.marks_details') || 'Marks Details'}</h3>
          <table className="marks-table">
            <thead>
              <tr>
                <th>{t('result.subject') || 'Subject'}</th>
                <th>{t('result.full_marks') || 'Full Marks'}</th>
                <th>{t('result.obtained') || 'Obtained'}</th>
              </tr>
            </thead>
            <tbody>
              {data.marks.map((m, idx) => (
                <tr key={idx}>
                  <td>{m.subject}</td>
                  <td>{m.fullMarks}</td>
                  <td>{m.obtained}</td>
                </tr>
              ))}
              <tr className="total-row">
                <td>{t('result.total') || 'Total'}</td>
                <td>{totalFull}</td>
                <td>{totalObtained}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {isEligibleForUpgrade && !showPayment && (
          <div className="upgrade-alert slide-up">
            <div className="upgrade-text">
              <h4>✨ {t('result.upgrade_eligible') || 'Eligible for Science Stream Upgrade!'}</h4>
              <p>{t('result.upgrade_desc') || 'Your score allows you to upgrade to the Science stream for a fee of ₹1500.'}</p>
            </div>
            <button 
              className="btn-primary"
              style={{background: 'linear-gradient(135deg, #00d2ff, #3a7bd5)'}}
              onClick={() => setShowPayment(true)}
            >
              {t('result.upgrade_now') || 'Upgrade Now'}
            </button>
          </div>
        )}

        {showPayment && (
          <div className="upgrade-section slide-up">
            <QRCodePayment amount={1500} onSuccess={handlePaymentSuccess} />
            <button 
              style={{background: 'transparent', border: 'none', color: '#aaa', cursor: 'pointer', display: 'block', margin: '15px auto 0'}}
              onClick={() => setShowPayment(false)}
            >
              {t('common.cancel') || 'Cancel'}
            </button>
          </div>
        )}

        <div className="action-buttons">
          <button className="btn-print" onClick={handlePrint}>
            🖨️ {t('result.print') || 'Print Certificate'}
          </button>
          {!showPayment && (
            <button className="btn-primary" onClick={() => window.location.href='/dashboard'}>
              {t('result.goto_dashboard') || 'Go to Dashboard'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdmissionResult;
