import React, { useMemo } from 'react';
import { Icon } from '../components/icons.jsx';
import { TriangleMark, BannerLogo } from '../components/brand.jsx';
import { ART } from '../components/illustrations.jsx';
import { REWARDS } from '../data.js';

const COLORS = ['#fff', '#fff', '#FFD9DC', '#111114', '#F4B740', '#fff'];

function Spark({ className }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="#fff" />
    </svg>
  );
}

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => {
        const r = (n) => ((Math.sin(i * 91.7 + n * 13.3) + 1) / 2);
        return {
          left: `${(r(1) * 100).toFixed(1)}%`,
          delay: `${(r(2) * 0.9).toFixed(2)}s`,
          dur: `${(2.1 + r(3) * 1.4).toFixed(2)}s`,
          size: 6 + Math.round(r(4) * 7),
          rot: Math.round(r(5) * 360),
          color: COLORS[i % COLORS.length],
          tri: i % 3 === 0,
        };
      }),
    [],
  );
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <i
          key={i}
          className={p.tri ? 'tri' : ''}
          style={{ left: p.left, animationDelay: p.delay, animationDuration: p.dur, width: p.size, height: p.tri ? p.size : p.size * 0.5, background: p.tri ? 'transparent' : p.color, '--c': p.color, '--r': `${p.rot}deg` }}
        />
      ))}
    </div>
  );
}

/** Screen 4 — Reward unlocked. */
export default function Unlocked({ go, reward, setReward }) {
  return (
    <>
      <div className="scroll with-cta unlock">
        <div className="unlock-hero">
          <Confetti />
          <TriangleMark size={190} fill="#fff" inner="#D6202B" style={{ position: 'absolute', right: -58, top: 70, opacity: 0.09, transform: 'rotate(14deg)' }} />
          <TriangleMark size={110} fill="#fff" inner="#D6202B" style={{ position: 'absolute', left: -34, top: 230, opacity: 0.07, transform: 'rotate(-18deg)' }} />
          <Spark className="sp1" />
          <Spark className="sp2" />
          <Spark className="sp3" />
          <header className="above unlock-row">
            <button className="round-back" onClick={() => go(3)} aria-label="Back to progress">
              <Icon name="chevL" size={20} stroke={2.7} />
            </button>
            <h1>Your reward is unlocked!</h1>
          </header>

          <div className="ticket-wrap above">
            <div className="ticket" style={{ '--ny': '140px' }}>
              <div className="ticket-top">
                <svg className="ticket-wm" viewBox="0 0 40 36" aria-hidden="true">
                  <path d="M20 2.4c.9 0 1.7.5 2.2 1.3l15 25.6c1 1.8-.3 4.1-2.4 4.1H5.2c-2.1 0-3.4-2.3-2.4-4.1l15-25.6c.5-.8 1.3-1.3 2.2-1.3Z" />
                </svg>
                <div className="ticket-brand">
                  <TriangleMark size={18} />
                  <span>Triangle Family Perks</span>
                </div>
                <span className="seal"><Icon name="check" size={18} stroke={3.4} /></span>
                <div className="ticket-amt">$15</div>
                <div className="ticket-label">
                  <i /><span>FAMILY PERKS VOUCHER</span><i />
                </div>
              </div>
              <div className="ticket-stub">
                <p>You’ve maintained two recurring household bills for three months. Choose your reward below.</p>
              </div>
              <span className="shine" />
            </div>
          </div>
        </div>

        <section className="choose">
          <h3>Choose your reward <em>One voucher · Annual</em></h3>
          <div className="rw-list" role="radiogroup" aria-label="Voucher reward">
            {Object.values(REWARDS).map((r) => {
              const Logo = BannerLogo[r.id];
              const Art = ART[r.art];
              const on = reward === r.id;
              return (
                <button key={r.id} role="radio" aria-checked={on} className={`rw ${on ? 'on' : ''}`} onClick={() => setReward(r.id)}>
                  <span className="rw-art"><Art size={46} /></span>
                  <span className="rw-main">
                    <Logo height={19} />
                    <b>{r.title}</b>
                    <small>
                      {r.bullets.map((b, i) => (
                        <React.Fragment key={b}>
                          {i > 0 && ' · '}
                          <span className="nb">{b}</span>
                        </React.Fragment>
                      ))}
                    </small>
                  </span>
                  <span className="rw-radio">{on && <Icon name="check" size={15} stroke={3.4} />}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
      <div className="cta-bar">
        <button className="btn-red" onClick={() => go(5)}>Select My Reward</button>
        <p>Earn your next annual voucher by keeping your qualifying recurring payments going.</p>
      </div>
    </>
  );
}
