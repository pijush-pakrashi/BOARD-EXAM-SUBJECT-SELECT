import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import SchoolSelector from '../components/SchoolSelector';
import MarksEntry from '../components/MarksEntry';
import StreamBadge from '../components/StreamBadge';
import QRCodePayment from '../components/QRCodePayment';
import '../styles/StudentRegistration.css';

const StudentRegistration = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    admitCard: '',
    rollNumber: '',
  });
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [marksData, setMarksData] = useState({ marks: [], total: 0, fullTotal: 0, percentage: 0 });
  const [calculatedStream, setCalculatedStream] = useState('');
  const [showUpgradePayment, setShowUpgradePayment] = useState(false);
  const [upgraded, setUpgraded] = useState(false);
  const [admissionConfirmed, setAdmissionConfirmed] = useState(false);
  const [emailSentToast, setEmailSentToast] = useState('');
  
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const determineStream = (percentage) => {
    if (percentage >= 90) return 'Science';
    if (percentage >= 80) return 'Commerce';
    if (percentage >= 60) return 'Arts';
    return 'Not Eligible';
  };

  useEffect(() => {
    if (marksData.percentage > 0) {
      setCalculatedStream(determineStream(marksData.percentage));
    } else {
      setCalculatedStream('');
    }
  }, [marksData.percentage]);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirmAdmission = () => {
    setAdmissionConfirmed(true);
    const targetStream = upgraded ? 'Science' : calculatedStream;
    setEmailSentToast(`📧 Notification email sent to ${formData.email}! Confirmation code & slip generated.`);
  };

  const handleUpgradeSuccess = () => {
    setShowUpgradePayment(false);
    setUpgraded(true);
    setCalculatedStream('Science');
    setEmailSentToast(`📧 Notification email sent to ${formData.email}! Stream upgraded to Science.`);
  };

  const isStep1Valid = formData.name && formData.email && formData.admitCard && formData.rollNumber;
  const isStep2Valid = selectedSchool !== null;
  const isStep3Valid = marksData.percentage > 0;

  const stepLabels = [
    t('student.steps.personalInfo') || 'Personal Info & Email',
    t('student.steps.selectSchool') || 'Select School',
    t('student.steps.enterMarks') || 'Enter Marks',
    t('student.steps.viewResult') || 'View Result'
  ];

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="step-body slide-up">
            <h3>📋 {stepLabels[0]}</h3>
            <div className="form-group">
              <label>{t('student.fields.name') || 'Student Full Name'}</label>
              <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Enter full name" />
            </div>
            <div className="form-group">
              <label>{t('student.fields.email') || 'Student / Parent Email Address'}</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="e.g. student@gmail.com" />
            </div>
            <div className="form-group">
              <label>{t('student.fields.admitCard') || 'Class 10 Admit Card Number'}</label>
              <input type="text" name="admitCard" value={formData.admitCard} onChange={handleInputChange} placeholder="e.g. WBBSE-45892" />
            </div>
            <div className="form-group">
              <label>{t('student.fields.rollNo') || 'Roll & Number'}</label>
              <input type="text" name="rollNumber" value={formData.rollNumber} onChange={handleInputChange} placeholder="e.g. 23B123" />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="step-body slide-up">
            <h3>🏫 {stepLabels[1]}</h3>
            <SchoolSelector selectedSchool={selectedSchool} onSelect={setSelectedSchool} />
          </div>
        );
      case 3:
        return (
          <div className="step-body slide-up">
            <h3>📝 {stepLabels[2]}</h3>
            <MarksEntry onMarksChange={setMarksData} />
            {marksData.percentage > 0 && (
              <div className="preview-badge fade-in">
                <p style={{color: 'var(--text-secondary)', marginBottom: '8px'}}>
                  {t('student.streamNames') || 'Projected Stream'}:
                </p>
                <StreamBadge stream={calculatedStream} />
              </div>
            )}
          </div>
        );
      case 4:
        return (
          <div className="step-body slide-up result-step">
            <h3>🎉 {stepLabels[3]}</h3>

            {emailSentToast && (
              <div className="email-toast slide-up" style={{ marginBottom: '1.5rem' }}>
                {emailSentToast}
              </div>
            )}
            
            {/* Student Summary */}
            <div className="result-summary glass-card">
              <div className="result-info-row">
                <span>📛 {formData.name}</span>
                <span>🏫 {selectedSchool?.name}</span>
              </div>
              <div className="result-info-row">
                <span>✉️ {formData.email}</span>
                <span>🎫 Admit: {formData.admitCard}</span>
              </div>
            </div>

            {/* Percentage Circle */}
            <div className="percentage-display">
              <div className="percentage-circle">
                <svg viewBox="0 0 120 120">
                  <circle className="circle-bg" cx="60" cy="60" r="54" />
                  <circle 
                    className="circle-fill" 
                    cx="60" cy="60" r="54" 
                    strokeDasharray={`${(marksData.percentage / 100) * 339.29} 339.29`}
                  />
                </svg>
                <div className="percentage-value">
                  <span className="percentage-number">{marksData.percentage}</span>
                  <span className="percentage-symbol">%</span>
                </div>
              </div>
              <p className="total-marks-text">
                {marksData.total} / {marksData.fullTotal} {t('student.percentage') || 'marks'}
              </p>
            </div>
            
            <StreamBadge stream={upgraded ? 'Science' : calculatedStream} large={true} />
            
            {/* Upgrade Option (85-89.99%) */}
            {marksData.percentage >= 85 && marksData.percentage < 90 && !upgraded && !showUpgradePayment && (
              <div className="upgrade-box glass-card fade-in">
                <h4>✨ {t('admission.upgrade') || 'Stream Upgrade Available!'}</h4>
                <p>{t('admission.paymentPrompt') || 'You are eligible to upgrade to Science stream by paying ₹1500 directly to the Assistant Principal.'}</p>
                <button className="btn-primary" onClick={() => setShowUpgradePayment(true)}>
                  💳 {t('admission.upgrade') || 'Upgrade to Science'} — ₹1500
                </button>
              </div>
            )}

            {/* QR Payment */}
            {showUpgradePayment && (
              <div className="payment-section fade-in">
                <QRCodePayment amount={1500} onSuccess={handleUpgradeSuccess} />
                <button className="btn-cancel" onClick={() => setShowUpgradePayment(false)}>
                  {t('common.cancel') || 'Cancel'}
                </button>
              </div>
            )}

            {/* Upgraded Success */}
            {upgraded && (
              <div className="upgrade-success fade-in">
                ✅ {t('payment.success') || 'Successfully upgraded to Science Stream!'}
              </div>
            )}

            {/* Polytechnic Option (65-100%) */}
            {marksData.percentage >= 65 && (
              <div className="polytechnic-box glass-card fade-in">
                <h4>🎓 {t('admission.polytechnicOption') || 'Polytechnic Entrance Eligible'}</h4>
                <p>With {marksData.percentage}%, you can apply for Polytechnic entrance exams.</p>
              </div>
            )}

            {/* Admission Confirmed */}
            {admissionConfirmed && (
              <div className="admission-confirmed fade-in">
                <div className="confirmed-check">✓</div>
                <h3>{t('common.success') || 'Application Submitted to School!'}</h3>
                <p>Application has been sent to <strong>{selectedSchool?.name}</strong>. A confirmation email has been sent to <strong>{formData.email}</strong>.</p>
                <button className="btn-primary" onClick={() => window.print()}>
                  🖨️ {t('common.print') || 'Print Certificate'}
                </button>
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="registration-container container fade-in">
      <h2 className="reg-title gradient-text">{t('student.registrationTitle') || 'Student Admission Registration'}</h2>
      
      {/* Step Indicator */}
      <div className="stepper">
        {[1, 2, 3, 4].map((i) => (
          <React.Fragment key={i}>
            <div className={`step ${step === i ? 'active' : ''} ${step > i ? 'completed' : ''}`}>
              <div className="step-circle">{step > i ? '✓' : i}</div>
              <div className="step-label">{stepLabels[i - 1]}</div>
            </div>
            {i < 4 && <div className={`step-line ${step > i ? 'completed' : ''}`}></div>}
          </React.Fragment>
        ))}
      </div>

      {/* Step Content */}
      <div className="step-content glass-card">
        {renderStepContent()}
        
        <div className="btn-group">
          {step > 1 && (
            <button className="btn-secondary" onClick={handlePrev}>
              ← {t('common.previous') || 'Back'}
            </button>
          )}
          
          {step < 4 ? (
            <button 
              className="btn-primary" 
              onClick={handleNext}
              disabled={(step === 1 && !isStep1Valid) || (step === 2 && !isStep2Valid) || (step === 3 && !isStep3Valid)}
            >
              {t('common.next') || 'Next'} →
            </button>
          ) : !admissionConfirmed ? (
            <button className="btn-primary btn-confirm" onClick={handleConfirmAdmission}>
              ✅ {t('common.submit') || 'Submit Application to School'}
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default StudentRegistration;
