import React from 'react';
import { Icon } from './icons.jsx';

export default function NavBar({ onBack, backLabel = 'Back', title, light = false, right }) {
  return (
    <div className={`nav ${light ? 'light' : ''}`}>
      <button className="nav-back" onClick={onBack}>
        <Icon name="chevL" size={22} stroke={2.5} />
        {backLabel}
      </button>
      <span className="nav-title">{title}</span>
      <span className="nav-right">{right}</span>
    </div>
  );
}
