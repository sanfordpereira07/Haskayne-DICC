import React, { useState } from 'react';
import { Icon } from '../components/icons.jsx';
import NavBar from '../components/NavBar.jsx';
import { TriangleMark } from '../components/brand.jsx';
import { BILL_CATEGORIES, TIERS } from '../data.js';

const STEPS = [
  { t: 'Switch two recurring bills', d: 'Move two bills you already pay to your card.' },
  { t: 'Maintain payments for three months', d: 'Keep both on your card for three months.' },
  { t: 'Unlock your in-store voucher', d: 'Choose Canadian Tire, Sport Chek or Mark’s.' },
];

/** Screen 2 — Program enrollment. */
export default function Enroll({ go }) {
  const [sel, setSel] = useState(1);
  const tier = TIERS[sel];
  return (
    <>
      <div className="scroll with-cta">
        <NavBar onBack={() => go(1)} backLabel="Home" title={<span className="nav-brand"><TriangleMark size={16} />Family Perks</span>} />
        <header className="page-head">
          <h1>Unlock your Family Perks</h1>
          <p className="page-tag">Your everyday bills. Extraordinary rewards.</p>
        </header>

        <section className="card steps">
          {STEPS.map((s, i) => (
            <div className="step" key={s.t}>
              <span className="step-n">{i + 1}</span>
              <div>
                <b>{s.t}</b>
                <small>{s.d}</small>
              </div>
            </div>
          ))}
        </section>

        <section className="block">
          <h3 className="blk-title">Eligible recurring bills</h3>
          <div className="bill-grid">
            {BILL_CATEGORIES.map((c) => (
              <div className="bill-cat" key={c.label}>
                <span className="bill-cat-ico"><Icon name={c.icon} size={26} stroke={1.7} /></span>
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="block">
          <h3 className="blk-title">Annual voucher by monthly bills <em>Tap a tier</em></h3>
          <div className="card tiers">
            <div className="tier-row" role="radiogroup" aria-label="Reward tier">
              {TIERS.map((t, i) => (
                <button key={t.range} role="radio" aria-checked={sel === i} className={`tier ${sel === i ? 'on' : ''}`} onClick={() => setSel(i)}>
                  <b>${t.voucher}</b>
                  <span>{t.range}</span>
                </button>
              ))}
            </div>
            <div className="tier-detail">
              <span className="tier-big">${tier.voucher}<small>per year</small></span>
              <p>
                {sel === 1 ? (
                  <>
                    <strong>Example:</strong> $85 mobile + $115 internet = $200 a month.
                  </>
                ) : (
                  <>
                    <strong>{tier.range} a month</strong> in bills unlocks ${tier.voucher} each year.
                  </>
                )}
              </p>
            </div>
          </div>
        </section>
      </div>
      <div className="cta-bar">
        <button className="btn-red" onClick={() => go(3)}>Get Started</button>
        <p>Annual vouchers renew each year while you stay eligible.</p>
      </div>
    </>
  );
}
