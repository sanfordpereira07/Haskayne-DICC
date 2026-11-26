import React, { useState } from 'react';
import { Icon } from '../components/icons.jsx';
import NavBar from '../components/NavBar.jsx';
import Qr from '../components/Qr.jsx';
import { TriangleMark, BannerLogo } from '../components/brand.jsx';
import { ART } from '../components/illustrations.jsx';
import { REWARDS } from '../data.js';

/** Screen 5 — In-store voucher redemption. */
export default function Voucher({ go, reward, onFindStore }) {
  const r = REWARDS[reward] ?? REWARDS.ct;
  const Logo = BannerLogo[r.id];
  const [added, setAdded] = useState({});

  return (
    <div className="scroll">
      <NavBar onBack={() => go(4)} backLabel="Rewards" title="My voucher" right={<Icon name="share" size={21} color="#D6202B" />} />

      <div className="ticket-wrap light">
        <div className={`ticket coupon ${r.id}`} style={{ '--ny': '114px' }}>
          <i className="coupon-bar" />
          <div className="coupon-top">
            <div className="coupon-head">
              <Logo height={26} />
              <span className="coupon-tag"><TriangleMark size={13} />Family Perks</span>
            </div>
            <div className="coupon-val">
              <span className="coupon-amt">$15</span>
              <div>
                <b>Voucher value</b>
                <small>Toward {r.short}</small>
              </div>
            </div>
          </div>
          <div className="coupon-mid">
            <div className="qr-box"><Qr text={`TRIANGLE-FAMILY-PERKS-CONCEPT-DEMO|${r.code}`} size={104} /></div>
            <dl>
              <div><dt>Expires</dt><dd>Dec 31, 2027</dd></div>
              <div><dt>Voucher no.</dt><dd className="mono">{r.code}</dd></div>
              <div><dt>Use</dt><dd>One time, in-store</dd></div>
            </dl>
          </div>
          <div className="coupon-how">
            <b>How to redeem</b>
            <ol>
              <li>Show this code at checkout</li>
              <li>A team member scans it</li>
              <li>$15 comes off your purchase</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="vc-actions">
        <button className="btn-red" onClick={onFindStore}>
          <Icon name="pin" size={20} stroke={2.2} />
          Find a Store
        </button>
        <p>Valid at participating {r.banner} locations only.</p>
      </div>

      <section className="visit">
        <div className="sec-head">
          <h3>Complete your visit</h3>
        </div>
        <p className="visit-lead">{r.recsLead}</p>
        <div className="rec-row">
          {r.recs.map((p) => {
            const Art = ART[p.art];
            const on = added[p.name];
            return (
              <article className="rec" key={p.name}>
                <div className="rec-art"><Art size={50} /></div>
                <b>{p.name}</b>
                <small>{p.detail}</small>
                <div className="rec-foot">
                  <span>{p.price}</span>
                  <button className={`add ${on ? 'on' : ''}`} aria-label={on ? 'Added to list' : 'Add to shopping list'} onClick={() => setAdded((a) => ({ ...a, [p.name]: !a[p.name] }))}>
                    <Icon name={on ? 'check' : 'plus'} size={16} stroke={2.8} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
