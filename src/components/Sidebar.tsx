"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import styles from './Sidebar.module.css';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Journals and Papers', path: '/literature-review' },
  { name: 'Research Question', path: '/research-question' },
  { name: 'Research Motivation', path: '/motivation' },
  { name: 'Project Architecture', path: '/architecture' },
  { name: 'Methodology', path: '/methodology' },
  { name: 'Drone Survey Research', path: '/drone-survey' },
  { name: 'Data & Message Protocols', path: '/data-protocols' },
  { name: 'AI / Vision Research', path: '/ai-vision' },
  { name: 'Digital Twin Research', path: '/digital-twin' },
  { name: 'Sensor Research', path: '/sensors' },
  { name: 'Experiments', path: '/upcoming' },
  { name: 'Results', path: '/upcoming' },
  { name: 'Reproducibility', path: '/upcoming' },
  { name: 'Research Log', path: '/upcoming' },
  { name: 'Publications / References', path: '/upcoming' },
  { name: 'Project / Team', path: '/team' },
  { name: 'Future Research', path: '/upcoming' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Close sidebar on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent scrolling when sidebar is open on mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Top Header (only visible on mobile) */}
      <div className={styles.mobileHeader}>
        <div className={styles.mobileBrand}>
          <strong>PolyTwin</strong> <span style={{opacity: 0.7, fontWeight: 300}}>Research</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {pathname !== '/contact' && (
            <Link href="/contact" className={styles.mobileContactBtn}>
              <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>&#9993;</span>
            </Link>
          )}
          <button className={styles.hamburgerBtn} onClick={() => setIsOpen(true)} aria-label="Open menu">
            &#9776;
          </button>
        </div>
      </div>

      {/* Overlay background for mobile */}
      <div 
        className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ''}`} 
        onClick={() => setIsOpen(false)}
      />

      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ''}`}>
        <div className={styles.header}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h2>PolyTwin</h2>
              <p className={styles.subtitle}>Research Platform</p>
            </div>
            <button className={styles.closeBtn} onClick={() => setIsOpen(false)} aria-label="Close menu">
              &times;
            </button>
          </div>
        </div>
        
        <nav className={styles.nav}>
          <ul>
            {navItems.map((item, index) => {
              const isActive = pathname === item.path;
              return (
                <li key={item.name}>
                  <Link href={item.path} className={`${styles.navLink} ${isActive ? styles.active : ''}`}>
                    <span className={styles.navNumber}>{(index + 1).toString().padStart(2, '0')}.</span>
                    <span className={styles.navText}>{item.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
