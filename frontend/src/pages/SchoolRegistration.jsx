import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/SchoolRegistration.css';

const defaultSubjects = [
  'Bengali', 'English', 'Mathematics', 'Physical Science', 
  'Life Science', 'History', 'Geography', 'Computer Science'
];

const SchoolRegistration = () => {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [codeError, setCodeError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    schoolCode: '',
    type: 'GOVERNMENT',
    address: '',
    district: '',
    state: 'West Bengal',
    pinCode: '',
    phone: '',
    email: '',
    apName: '',
    apDesignation: 'Assistant Principal',
    apPhone: '',
    upiId: '',
    accountHolder: '',
    subjects: ['Bengali', 'English', 'Mathematics', 'Physical Science', 'Life Science', 'History', 'Geography']
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'schoolCode') setCodeError('');
  };

  const toggleSubject = (subject) => {
    setFormData(prev => {
      const isSelected = prev.subjects.includes(subject);
      return {
        ...prev,
        subjects: isSelected 
          ? prev.subjects.filter(s => s !== subject)
          : [...prev.subjects, subject]
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Security Verification: Validate Official School Index / DISE Code format
    if (!formData.schoolCode.trim() || formData.schoolCode.length < 4) {
      setCodeError('⚠️ Invalid Official School Verification Code! Please provide valid Govt Index / DISE Code to prevent portal misuse.');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1800);
  };

  if (isSuccess) {
    return (
      <div className="school-reg-container container fade-in">
        <div className="success-state glass-card">
          <div className="success-icon">✓</div>
          <h2>{t('school_reg.success_title') || 'School Registration & Code Verified!'}</h2>
          <p>
            Official School Code <strong>({formData.schoolCode})</strong> has been authenticated. 
            Assistant Principal account created for <strong>{formData.apName}</strong>.
          </p>
          <button className="btn-primary" onClick={() => window.location.href='/login'} style={{margin: '25px auto 0'}}>
            Go to Assistant Principal Login →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="school-reg-container container slide-up">
      <div className="school-reg-header glass-card">
        <h2>🏫 Official School & Assistant Principal Registration</h2>
        <p>Verified Registration Portal for Board Approved Schools</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card form-card">
        {/* Security Alert Notice */}
        <div className="security-notice">
          🔒 <strong>Security Warning:</strong> Only authorized School Authorities / Assistant Principals with an Official Govt Index Code or DISE Code are allowed to register. Unauthorized registration is strictly prohibited.
        </div>

        {/* Section 1: School Information */}
        <div className="form-section">
          <h3>🏛️ School Details & Verification Code</h3>
          
          <div className="form-row">
            <div className="form-group flex-2">
              <label>School Official Full Name *</label>
              <input type="text" name="name" className="form-control" placeholder="e.g. Kolkata High School" value={formData.name} onChange={handleChange} required />
            </div>
            
            <div className="form-group flex-1">
              <label>Official School Verification / Index Code *</label>
              <input 
                type="text" 
                name="schoolCode" 
                className={`form-control ${codeError ? 'input-error' : ''}`}
                placeholder="e.g. WB-HS-10492" 
                value={formData.schoolCode} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          {codeError && <div className="error-text">{codeError}</div>}

          <div className="form-group" style={{marginTop: '15px', marginBottom: '20px'}}>
            <label>School Category *</label>
            <div className="radio-group">
              <label className={`radio-label ${formData.type === 'GOVERNMENT' ? 'active' : ''}`}>
                <input type="radio" name="type" value="GOVERNMENT" checked={formData.type === 'GOVERNMENT'} onChange={handleChange} />
                Government School
              </label>
              <label className={`radio-label ${formData.type === 'PRIVATE' ? 'active' : ''}`}>
                <input type="radio" name="type" value="PRIVATE" checked={formData.type === 'PRIVATE'} onChange={handleChange} />
                Private School
              </label>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>School Email Address *</label>
              <input type="email" name="email" className="form-control" placeholder="e.g. contact@school.edu" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>School Contact Phone *</label>
              <input type="tel" name="phone" className="form-control" placeholder="e.g. 033-24891000" value={formData.phone} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Full School Address *</label>
            <input type="text" name="address" className="form-control" placeholder="Street, City/Village" value={formData.address} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>District *</label>
              <select name="district" className="form-control" value={formData.district} onChange={handleChange} required>
                <option value="">Select District</option>
                <option value="Kolkata">Kolkata</option>
                <option value="Howrah">Howrah</option>
                <option value="Hooghly">Hooghly</option>
                <option value="North 24 Parganas">North 24 Parganas</option>
                <option value="South 24 Parganas">South 24 Parganas</option>
                <option value="Midnapore">Midnapore</option>
                <option value="Burdwan">Burdwan</option>
              </select>
            </div>
            <div className="form-group">
              <label>PIN Code *</label>
              <input type="text" name="pinCode" className="form-control" placeholder="6 Digit PIN" value={formData.pinCode} onChange={handleChange} required />
            </div>
          </div>
        </div>

        {/* Section 2: Assistant Principal Info */}
        <div className="form-section">
          <h3>👨‍🏫 Assistant Principal / Authority Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input type="text" name="apName" className="form-control" placeholder="e.g. Dr. Subhash Chandra Roy" value={formData.apName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Designation *</label>
              <input type="text" name="apDesignation" className="form-control" value={formData.apDesignation} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>Official Mobile Number *</label>
            <input type="tel" name="apPhone" className="form-control" placeholder="+91 9830000000" value={formData.apPhone} onChange={handleChange} required />
          </div>
        </div>

        {/* Section 3: Payment Setup */}
        <div className="form-section">
          <h3>💳 Payment Setup (For ₹1500 Science Stream Upgrades)</h3>
          <p className="section-note">This UPI ID will receive funds directly when a student (85%-89.99%) upgrades to Science.</p>
          <div className="form-row">
            <div className="form-group">
              <label>Assistant Principal / School Official UPI ID *</label>
              <input type="text" name="upiId" className="form-control" placeholder="e.g. schoolname@sbi or 9830000000@upi" value={formData.upiId} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Bank Account Holder Name *</label>
              <input type="text" name="accountHolder" className="form-control" placeholder="Name as per Bank Account" value={formData.accountHolder} onChange={handleChange} required />
            </div>
          </div>
        </div>

        {/* Section 4: Subjects */}
        <div className="form-section">
          <h3>📚 Class 11-12 Available Subjects</h3>
          <div className="subjects-grid">
            {defaultSubjects.map(subject => (
              <label 
                key={subject} 
                className={`subject-checkbox ${formData.subjects.includes(subject) ? 'selected' : ''}`}
              >
                <input 
                  type="checkbox" 
                  checked={formData.subjects.includes(subject)}
                  onChange={() => toggleSubject(subject)}
                />
                {subject}
              </label>
            ))}
          </div>
        </div>

        <div className="submit-container">
          <button type="submit" className="btn-primary btn-submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <><span className="spinner"></span> Verifying School Code & Registering...</>
            ) : (
              'Verify School Code & Submit Registration →'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SchoolRegistration;
