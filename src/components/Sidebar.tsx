"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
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

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <h2>PolyTwin</h2>
        <p className={styles.subtitle}>Research Platform</p>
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
  );
}
