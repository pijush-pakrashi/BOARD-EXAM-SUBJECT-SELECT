import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import StreamBadge from '../components/StreamBadge';
import '../styles/AdminDashboard.css';

const initialAdmissions = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul.s@gmail.com', school: 'Kolkata Boys High School', percentage: 92.5, stream: 'Science', status: 'Pending', date: '2026-07-20' },
  { id: 2, name: 'Priya Das', email: 'priya.das@gmail.com', school: 'South Point School', percentage: 88.0, stream: 'Commerce', status: 'Pending', date: '2026-07-21' },
  { id: 3, name: 'Amit Kumar', email: 'amit.k@gmail.com', school: 'Howrah Zilla School', percentage: 75.2, stream: 'Arts', status: 'Approved', date: '2026-07-21' },
  { id: 4, name: 'Sneha Roy', email: 'sneha.roy@gmail.com', school: 'Don Bosco School', percentage: 95.0, stream: 'Science', status: 'Approved', date: '2026-07-22' },
  { id: 5, name: 'Rohan Gupta', email: 'rohan.g@gmail.com', school: 'Ramakrishna Mission', percentage: 82.4, stream: 'Commerce', status: 'Approved', date: '2026-07-22' },
  { id: 6, name: 'Anjali Sen', email: 'anjali.sen@gmail.com', school: 'Midnapore Collegiate', percentage: 68.9, stream: 'Arts', status: 'Approved', date: '2026-07-22' },
  { id: 7, name: 'Vikram Singh', email: 'vikram.s@gmail.com', school: 'South Point School', percentage: 86.5, stream: 'Science', status: 'Approved', date: '2026-07-23' },
  { id: 8, name: 'Pooja Banerjee', email: 'pooja.b@gmail.com', school: 'Kolkata Boys High School', percentage: 55.0, stream: 'Not Eligible', status: 'Rejected', date: '2026-07-23' },
];

const AdminDashboard = () => {
  const { t, currentLang } = useLanguage();
  const [admissions, setAdmissions] = useState(initialAdmissions);
  const [activeTab, setActiveTab] = useState('ALL'); // ALL, PENDING, APPROVED, REJECTED
  const [notification, setNotification] = useState('');

  const handleStatusChange = (id, newStatus, studentName, studentEmail, stream) => {
    setAdmissions(prev => prev.map(item => 
      item.id === id ? { ...item, status: newStatus } : item
    ));

    const statusText = newStatus === 'Approved' ? (currentLang === 'bn' ? 'অনুমোদিত' : 'Approved') : (currentLang === 'bn' ? 'বাতিল' : 'Rejected');
    const msg = currentLang === 'bn' 
      ? `📧 নোটিফিকেশন ইমেইল পাঠানো হয়েছে (${studentEmail})! আবেদনপত্রটি ${statusText} করা হয়েছে।` 
      : `📧 Notification Sent to ${studentEmail}! Admission status updated to ${statusText}.`;
    
    setNotification(msg);
    setTimeout(() => setNotification(''), 5000);
  };

  // Filter admissions by tab
  const filteredAdmissions = admissions.filter(item => {
    if (activeTab === 'PENDING') return item.status === 'Pending';
    if (activeTab === 'APPROVED') return item.status === 'Approved';
    if (activeTab === 'REJECTED') return item.status === 'Rejected';
    return true;
  });

  const totalStudents = admissions.length;
  const pendingCount = admissions.filter(a => a.status === 'Pending').length;
  const approvedAdmissions = admissions.filter(a => a.status === 'Approved').length;
  const rejectedCount = admissions.filter(a => a.status === 'Rejected').length;
  const totalRevenue = admissions.filter(a => a.stream === 'Science' && a.percentage < 90).length * 1500;

  return (
    <div className="admin-dashboard container fade-in">
      {/* Header */}
      <div className="dashboard-header glass-card">
        <div>
          <h2>🏫 {t('dashboard.title')}</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            {t('dashboard.subtitle')}
          </p>
        </div>
        <div className="date-badge">
          📅 {new Date().toLocaleDateString(currentLang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </div>

      {/* Email Notification Toast */}
      {notification && (
        <div className="email-toast slide-up">
          {notification}
        </div>
      )}

      {/* Stat Cards */}
      <div className="stats-grid">
        <div className="stat-card glass-card">
          <div className="stat-icon students">👥</div>
          <div className="stat-info">
            <span className="stat-label">{t('dashboard.total_students')}</span>
            <span className="stat-value">{totalStudents}</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-icon pending-icon">⏳</div>
          <div className="stat-info">
            <span className="stat-label">{t('dashboard.tab_pending')}</span>
            <span className="stat-value" style={{ color: '#f59e0b' }}>{pendingCount}</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-icon admissions">✅</div>
          <div className="stat-info">
            <span className="stat-label">{t('dashboard.admissions')}</span>
            <span className="stat-value">{approvedAdmissions}</span>
          </div>
        </div>
        <div className="stat-card glass-card">
          <div className="stat-icon revenue">💰</div>
          <div className="stat-info">
            <span className="stat-label">{t('dashboard.revenue')}</span>
            <span className="stat-value">₹{totalRevenue.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Stream Breakdown */}
        <div className="chart-section glass-card">
          <h3 className="section-title">📊 {t('dashboard.stream_distribution')}</h3>
          
          <div className="css-bar-chart">
            <div className="bar-item">
              <div className="bar-header">
                <span>{currentLang === 'bn' ? 'সায়েন্স সেকশন (বিজ্ঞান)' : 'Science Stream (≥90% or Upgraded)'}</span>
                <span>3 (37.5%)</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill science" style={{ width: '37.5%' }}></div>
              </div>
            </div>
            
            <div className="bar-item">
              <div className="bar-header">
                <span>{currentLang === 'bn' ? 'কমার্ছ সেকশন (বাণিজ্য)' : 'Commerce Stream (80%-89%)'}</span>
                <span>2 (25.0%)</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill commerce" style={{ width: '25.0%' }}></div>
              </div>
            </div>
            
            <div className="bar-item">
              <div className="bar-header">
                <span>{currentLang === 'bn' ? 'আর্টস সেকশন (মানবিক)' : 'Arts Stream (60%-79%)'}</span>
                <span>2 (25.0%)</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill arts" style={{ width: '25.0%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Admissions Table with Clean Filter Tabs */}
        <div className="table-section glass-card">
          <div className="table-header-flex">
            <h3 className="section-title" style={{ margin: 0, border: 'none' }}>
              📝 {t('dashboard.recent_admissions')}
            </h3>

            {/* Filter Tabs */}
            <div className="dashboard-tabs">
              <button 
                className={`tab-btn ${activeTab === 'ALL' ? 'active' : ''}`}
                onClick={() => setActiveTab('ALL')}
              >
                📋 {t('dashboard.tab_all')} ({totalStudents})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'PENDING' ? 'active' : ''}`}
                onClick={() => setActiveTab('PENDING')}
              >
                ⏳ {t('dashboard.tab_pending')} ({pendingCount})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'APPROVED' ? 'active' : ''}`}
                onClick={() => setActiveTab('APPROVED')}
              >
                ✅ {t('dashboard.tab_approved')} ({approvedAdmissions})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'REJECTED' ? 'active' : ''}`}
                onClick={() => setActiveTab('REJECTED')}
              >
                ❌ {t('dashboard.tab_rejected')} ({rejectedCount})
              </button>
            </div>
          </div>

          <div className="table-responsive" style={{ marginTop: '1rem' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>{t('dashboard.student')}</th>
                  <th>{t('dashboard.school')}</th>
                  <th>{t('dashboard.percentage')}</th>
                  <th>{t('dashboard.stream')}</th>
                  <th>{t('dashboard.status')}</th>
                  <th>{t('dashboard.action')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredAdmissions.length > 0 ? (
                  filteredAdmissions.map(adm => (
                    <tr key={adm.id}>
                      <td>
                        <div className="student-name">{adm.name}</div>
                        <div className="student-email">✉️ {adm.email}</div>
                      </td>
                      <td>{adm.school}</td>
                      <td className="percentage-cell">{adm.percentage}%</td>
                      <td><StreamBadge stream={adm.stream} /></td>
                      <td>
                        <span className={`status-badge ${adm.status.toLowerCase()}`}>
                          {adm.status === 'Approved' ? (currentLang === 'bn' ? 'অনুমোদিত' : 'Approved') :
                           adm.status === 'Pending' ? (currentLang === 'bn' ? 'পেন্ডিং' : 'Pending') :
                           (currentLang === 'bn' ? 'বাতিলকৃত' : 'Rejected')}
                        </span>
                      </td>
                      <td>
                        {adm.status === 'Pending' ? (
                          <div className="action-btn-group">
                            <button 
                              className="btn-action approve"
                              onClick={() => handleStatusChange(adm.id, 'Approved', adm.name, adm.email, adm.stream)}
                            >
                              ✓ {t('dashboard.accept')}
                            </button>
                            <button 
                              className="btn-action reject"
                              onClick={() => handleStatusChange(adm.id, 'Rejected', adm.name, adm.email, adm.stream)}
                            >
                              ✗ {t('dashboard.reject')}
                            </button>
                          </div>
                        ) : (
                          <span className="processed-label">
                            {t('dashboard.processed')}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                      {t('common.noResults')}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
