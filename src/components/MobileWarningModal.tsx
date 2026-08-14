"use client";

import { useState, useEffect } from 'react';

export default function MobileWarningModal() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if we've already acknowledged it this session
    const hasAcknowledged = sessionStorage.getItem('mobileWarningAcknowledged');
    
    // Check if the screen is smaller than a standard laptop (1024px)
    if (!hasAcknowledged && window.innerWidth < 1024) {
      setIsVisible(true);
    }
  }, []);

  const handleAcknowledge = () => {
    sessionStorage.setItem('mobileWarningAcknowledged', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.7)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999, // Ensure it's on top of absolutely everything
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'var(--bg-color)',
        padding: '30px',
        borderRadius: '12px',
        maxWidth: '450px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        textAlign: 'center',
        border: '1px solid var(--border-color)'
      }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '15px' }}>🖥️</div>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--text-primary)', marginBottom: '15px' }}>
          Optimal Viewing Experience
        </h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '25px', fontSize: '0.95rem', lineHeight: 1.6 }}>
          We noticed you are viewing the PolyTwin Research Platform on a smaller device. 
          Because our research contains detailed diagrams, telemetry data, and architectural models, 
          we highly recommend viewing this site on a laptop or desktop PC for the clearest observations.
        </p>
        <button 
          onClick={handleAcknowledge}
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer',
            width: '100%',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-hover)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-primary)'}
        >
          Acknowledged
        </button>
      </div>
    </div>
  );
}
