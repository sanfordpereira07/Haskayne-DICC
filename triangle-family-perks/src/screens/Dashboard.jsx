import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/icons.jsx';
import NavBar from '../components/NavBar.jsx';
import { TriangleMark } from '../components/brand.jsx';
import { CUSTOMER, MONTHS } from '../data.js';

/** Screen 3 — Payment progress dashboard. */
export default function Dashboard({ go, showDemo = true }) {
  const [done, setDone] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const advance = () => {
    if (done) return;
    setDone(true);
    timer.current = setTimeout(() => go(4), 1500);
  };

  const pct = done ? 100 : 67;
  const completed = done ? 3 : 2;

  return (
    <div className="scroll">
      <NavBar onBack={() => go(2)} backLabel="Back" title={<span className="nav-brand"><TriangleMark size={16} />Family Perks</span>} />
      <header className="page-head tight">
        <h1>My Family Perks</h1>
      </header>

      <section className="card progress-card">
        <h2 className={`headline ${done ? 'ok' : ''}`}>
          {done ? 'Qualification complete!' : 'You’re one month away from your $15 reward!'}
        </h2>
        <p className="sub">
          {done ? 'Unlocking your exclusive in-store voucher…' : 'Keep both bills on your Triangle Mastercard to unlock your exclusive in-store voucher.'}
        </p>

        <div className="pbar-head">
          <span>{completed} of 3 months completed</span>
          <b>{pct}%</b>
        </div>
        <div className="pbar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ width: `${pct}%` }} className={done ? 'full' : ''} />
        </div>

        <ol className="timeline">
          {MONTHS.map((m, i) => {
            const state = i < completed ? 'done' : i === completed ? 'now' : 'todo';
            return (
              <li key={m} className={state}>
                <span className="node">{state === 'done' ? <Icon name="check" size={17} stroke={3.2} /> : state === 'now' ? <i /> : null}</span>
                <b>Month {i + 1}</b>
                <small>{state === 'done' ? `${m} · Paid` : state === 'now' ? `${m} · Pending` : m}</small>
              </li>
            );
          })}
          <li className={`reward ${done ? 'done' : 'todo'}`}>
            <span className="node"><Icon name={done ? 'gift' : 'lock'} size={16} stroke={2.2} /></span>
            <b>Voucher</b>
            <small>{done ? 'Unlocked' : 'Locked'}</small>
          </li>
        </ol>
      </section>

      <section className="card bills-card">
        <div className="stats">
          <div><small>Eligible bills connected</small><b>2 of 2</b></div>
          <div><small>Current reward tier</small><b className="red">$15</b></div>
        </div>
        {[
          { icon: 'phone', name: 'Mobile phone', amt: '$85' },
          { icon: 'wifi', name: 'Internet', amt: '$115' },
        ].map((b) => (
          <div className="bill" key={b.name}>
            <span className="bill-ico"><Icon name={b.icon} size={22} /></span>
            <div className="bill-main">
              <b>{b.name}</b>
              <small>Verified · Card ••{CUSTOMER.card}</small>
            </div>
            <div className="bill-amt">
              {b.amt}
              <small>/month</small>
            </div>
            <span className="tick"><Icon name="check" size={15} stroke={3.4} /></span>
          </div>
        ))}
        <div className="bills-total">
          <span>Total qualifying monthly payments</span>
          <b>$200</b>
        </div>
      </section>

      <section className={`locked ${done ? 'open' : ''}`}>
        <span className="locked-ico"><Icon name={done ? 'gift' : 'lock'} size={22} /></span>
        <div>
          <b>$15 FAMILY PERKS VOUCHER</b>
          <small>{done ? 'Ready to claim' : 'Unlocks after Month 3'}</small>
        </div>
        <span className="locked-amt">$15</span>
      </section>

      {showDemo && (
        <button className="demo-btn" data-demo onClick={advance} disabled={done}>
          <Icon name="play" size={14} />
          Demo: advance to completed qualification
        </button>
      )}
    </div>
  );
}
