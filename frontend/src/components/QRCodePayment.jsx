import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import '../styles/QRCodePayment.css';

const QRCodePayment = ({ amount = 1500, onSuccess }) => {
  const { t } = useLanguage();
  const [transactionId, setTransactionId] = useState('');
  const [status, setStatus] = useState('initial'); // initial, processing, success
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds

  useEffect(() => {
    if (status !== 'initial') return;
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [status]);

  const handlePayment = () => {
    if (!transactionId.trim()) return;
    
    setStatus('processing');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => {
        if (onSuccess) onSuccess(transactionId);
      }, 2000);
    }, 2000);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (status === 'success') {
    return (
      <div className="qr-payment-container glass-card fade-in">
        <div className="success-state">
          <div className="checkmark-circle">
            <span className="checkmark">✓</span>
          </div>
          <div className="success-text">{t('payment.success') || 'Payment Successful!'}</div>
          <p style={{ color: '#aaa', marginTop: '10px' }}>
            {t('payment.ref_id') || 'Ref ID'}: {transactionId}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="qr-payment-container glass-card fade-in">
      <h3 className="qr-payment-title">{t('payment.title') || 'Stream Upgrade Payment'}</h3>
      <div className="qr-amount">₹{amount}</div>
      
      <div className="timer">
        <span>⏱</span> {formatTime(timeLeft)}
      </div>

      <div className="qr-box">
        <div className="qr-placeholder">
          <span>SCAN ME</span>
        </div>
        <div className="upi-id">portal@upi</div>
      </div>

      <div className="transaction-input-group">
        <label>{t('payment.transaction_id') || 'Enter UPI Transaction ID'}</label>
        <input 
          type="text" 
          className="transaction-input"
          placeholder="e.g. 123456789012"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          disabled={status !== 'initial'}
        />
      </div>

      <button 
        className="payment-btn"
        onClick={handlePayment}
        disabled={!transactionId.trim() || status !== 'initial' || timeLeft === 0}
      >
        {status === 'processing' ? (
          <span className="spinner"></span>
        ) : (
          t('payment.confirm') || 'Confirm Payment'
        )}
      </button>
    </div>
  );
};

export default QRCodePayment;
