import React from 'react';
import { Icon } from '../components/icons.jsx';
import { TriangleRewardsLogo, TriangleMark, BannerLogo } from '../components/brand.jsx';
import { ART } from '../components/illustrations.jsx';
import { CUSTOMER, WEEKLY_OFFERS } from '../data.js';

/** Screen 1 — Personalized invitation on the Triangle Rewards home screen. */
export default function Home({ go }) {
  return (
    <div className="scroll">
      <header className="home-head">
        <div className="home-top">
          <TriangleRewardsLogo height={30} />
          <div className="top-actions">
            <button className="round-btn" aria-label="Notifications">
              <Icon name="bell" size={22} />
              <i className="bell-dot" />
            </button>
            <div className="avatar">{CUSTOMER.first[0]}</div>
          </div>
        </div>
        <h1 className="greet">Good morning, {CUSTOMER.first}</h1>
      </header>

      <section className="balance">
        <svg className="balance-mark" viewBox="0 0 40 36" aria-hidden="true">
          <path d="M20 2.4c.9 0 1.7.5 2.2 1.3l15 25.6c1 1.8-.3 4.1-2.4 4.1H5.2c-2.1 0-3.4-2.3-2.4-4.1l15-25.6c.5-.8 1.3-1.3 2.2-1.3Z" />
        </svg>
        <div className="bal-left">
          <div className="bal-label">
            <TriangleMark size={15} fill="#fff" inner="#18181B" /> CT Money balance
          </div>
          <div className="bal-amt">$47.85</div>
        </div>
        <button className="bal-btn">Redeem</button>
      </section>

      <section className="promo" aria-label="Triangle Family Perks">
        <div className="promo-band">
          <span className="promo-brand">
            <TriangleMark size={20} fill="#fff" inner="#D6202B" />
            Triangle Family Perks
          </span>
          <span className="pill-new">NEW</span>
        </div>
        <div className="promo-body">
          <h2>Make your bills work for you.</h2>
          <p>Switch two recurring household bills to your Triangle Mastercard and unlock up to $45 in annual in-store rewards.</p>
          <div className="flow" aria-hidden="true">
            <div className="flow-bills">
              <span className="chip"><Icon name="phone" size={20} /></span>
              <span className="chip"><Icon name="wifi" size={20} /></span>
            </div>
            <Icon name="arrowR" size={18} color="#9a9ba3" />
            <div className="mini-card">
              <TriangleMark size={15} fill="#fff" inner="#D6202B" />
              <span className="mini-dots"><i /><i /></span>
            </div>
            <Icon name="arrowR" size={18} color="#9a9ba3" />
            <div className="mini-ticket">
              <small>up to</small>
              <b>$45</b>
            </div>
          </div>
          <button className="btn-red" onClick={() => go(2)}>Activate Family Perks</button>
          <div className="promo-foot">No extra spending — just switch bills you already pay.</div>
        </div>
      </section>

      <section className="offers">
        <div className="sec-head">
          <h3>This week’s Triangle offers</h3>
          <span className="link">See all</span>
        </div>
        <div className="offer-row">
          {WEEKLY_OFFERS.map((o) => {
            const Logo = BannerLogo[o.banner];
            const Art = ART[o.art];
            return (
              <article className="offer" key={o.banner}>
                <Logo height={18} />
                <b>{o.title}</b>
                <div className="offer-foot">
                  <small>{o.ends}</small>
                  <Art size={38} />
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
