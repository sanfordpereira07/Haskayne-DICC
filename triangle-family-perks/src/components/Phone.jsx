import React from 'react';
import { Icon } from './icons.jsx';

export const PHONE_W = 420; // outer width incl. bezel
export const PHONE_H = 879; // outer height incl. bezel

function StatusBar({ tone = 'dark', bg = 'transparent' }) {
  const c = tone === 'light' ? '#fff' : '#000';
  return (
    <div className="status-bar" style={{ color: c, background: bg }}>
      <span className="status-time">9:41</span>
      <div className="status-icons">
        {/* cellular */}
        <svg width="19" height="12" viewBox="0 0 19 12" fill={c} aria-hidden="true">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5" y="5" width="3.2" height="7" rx="1" />
          <rect x="10" y="2.500" width="3.2" height="9.500" rx="1" />
          <rect x="15" y="0" width="3.2" height="12" rx="1" />
        </svg>
        {/* wifi */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill={c} aria-hidden="true">
          <path d="M8.500 2.300c2.300 0 4.500.9 6.100 2.500l1-1A10.500 10.500 0 0 0 8.500.9 10.500 10.500 0 0 0 1.400 3.800l1 1a8.900 8.900 0 0 1 6.100-2.500Z" />
          <path d="M8.500 6c1.300 0 2.500.5 3.400 1.300l1-1A7.200 7.200 0 0 0 8.500 4.500 7.200 7.200 0 0 0 4.100 6.300l1 1C6 6.500 7.200 6 8.500 6Z" />
          <path d="M8.500 9.200c.6 0 1.200.3 1.600.7L8.500 11.600 6.900 9.900c.4-.4 1-.7 1.600-.7Z" />
        </svg>
        {/* battery */}
        <svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true">
          <rect x=".5" y=".5" width="23" height="12" rx="3.800" fill="none" stroke={c} opacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2.400" fill={c} />
          <path d="M25 4.500v4c.8-.3 1.500-1.100 1.500-2s-.7-1.700-1.500-2Z" fill={c} opacity=".45" />
        </svg>
      </div>
    </div>
  );
}

const TABS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'offers', label: 'Offers', icon: 'tag' },
  { id: 'perks', label: 'Family Perks', icon: 'gift' },
  { id: 'money', label: 'CT Money', icon: 'coin' },
  { id: 'account', label: 'Account', icon: 'user' },
];

function TabBar({ active, onTab }) {
  return (
    <nav className="tab-bar" aria-label="Main">
      <div className="tab-row">
        {TABS.map((t) => (
          <button key={t.id} className={`tab ${active === t.id ? 'on' : ''}`} onClick={() => onTab?.(t.id)} aria-current={active === t.id}>
            <span className="tab-icon">
              <Icon name={t.icon} size={25} stroke={active === t.id ? 2 : 1.7} />
              {t.id === 'perks' && active !== 'perks' && <i className="tab-dot" />}
            </span>
            <span className="tab-label">{t.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

/**
 * Realistic modern iPhone frame: titanium edge, thin black bezel, Dynamic Island,
 * status bar, tab bar and home indicator. Screen content is 393 × 852 pt.
 */
export default function Phone({ children, tab, onTab, statusTone = 'dark', statusBg = 'transparent', toast, hideTabBar }) {
  return (
    <div className="phone" style={{ width: PHONE_W, height: PHONE_H }}>
      <i className="btn btn-action" />
      <i className="btn btn-volup" />
      <i className="btn btn-voldn" />
      <i className="btn btn-power" />
      <div className="phone-bezel">
        <div className="phone-screen">
          {children}
          <StatusBar tone={statusTone} bg={statusBg} />
          <div className="island" />
          {!hideTabBar && <TabBar active={tab} onTab={onTab} />}
          <div className="home-indicator" />
          {toast && <div className="toast" key={toast.key}>{toast.text}</div>}
        </div>
      </div>
    </div>
  );
}
