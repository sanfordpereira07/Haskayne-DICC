import React from 'react';

/**
 * Simplified brand marks used for this concept mockup.
 * These are redrawn approximations — swap in the official brand assets before any external use.
 */

export const RED = '#D6202B';

const LEAF =
  'M50 4 L57 21 L69 14 L66 37 L84 29 L79 47 L96 51 L78 64 L83 79 L55 73 L55 96 L45 96 L45 73 L17 79 L22 64 L4 51 L21 47 L16 29 L34 37 L31 14 L43 21 Z';

/** Rounded red triangle mark. */
export function TriangleMark({ size = 28, fill = RED, inner = '#fff', style }) {
  return (
    <svg width={size} height={size * 0.9} viewBox="0 0 40 36" style={{ flex: 'none', ...style }} aria-hidden="true">
      <path
        d="M20 2.4c.9 0 1.7.5 2.2 1.3l15 25.6c1 1.8-.3 4.1-2.4 4.1H5.2c-2.1 0-3.4-2.3-2.4-4.1l15-25.6c.5-.8 1.3-1.3 2.2-1.3Z"
        fill={fill}
      />
      <path d="M20 12.2 27.6 25.4H12.4Z" fill={inner} />
    </svg>
  );
}

/** Triangle Rewards lock-up (mark + lowercase wordmark). */
export function TriangleRewardsLogo({ height = 28, light = false }) {
  const ink = light ? '#fff' : '#111';
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: height * 0.28, height }}>
      <TriangleMark size={height} fill={light ? '#fff' : RED} inner={light ? RED : '#fff'} />
      <div style={{ lineHeight: 1, color: ink }}>
        <div style={{ fontWeight: 800, fontSize: height * 0.62, letterSpacing: '-0.03em' }}>triangle</div>
        <div
          style={{
            fontWeight: 700,
            fontSize: height * 0.3,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            marginTop: height * 0.06,
            color: light ? 'rgba(255,255,255,.85)' : RED,
          }}
        >
          rewards
        </div>
      </div>
    </div>
  );
}

/** Canadian Tire mark: red triangle, white inset, green maple leaf. */
export function CanadianTireMark({ size = 40 }) {
  return (
    <svg width={size} height={size * 0.92} viewBox="0 0 48 44" style={{ flex: 'none' }} aria-hidden="true">
      <path
        d="M24 2c1 0 2 .6 2.6 1.6l18.4 31.4c1.3 2.2-.3 5-2.9 5H5.9c-2.6 0-4.2-2.8-2.9-5L21.4 3.6C22 2.6 23 2 24 2Z"
        fill={RED}
      />
      <g transform="translate(14.2 17.5) scale(.2)">
        <path d={LEAF} fill="#fff" />
      </g>
    </svg>
  );
}

export function CanadianTireLogo({ height = 28, light = false }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: height * 0.3, height }}>
      <CanadianTireMark size={height * 1.05} />
      <div
        style={{
          fontWeight: 800,
          fontSize: height * 0.52,
          letterSpacing: '-0.02em',
          lineHeight: 0.95,
          color: light ? '#fff' : '#111',
        }}
      >
        Canadian
        <br />
        Tire
      </div>
    </div>
  );
}

export function SportChekLogo({ height = 28, light = false }) {
  const c = light ? '#fff' : RED;
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: height * 0.2, height }}>
      <svg width={height * 0.9} height={height * 0.9} viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill={c} />
        <path d="m8.5 16.8 5 5 10-11.4" fill="none" stroke={light ? RED : '#fff'} strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <div
        style={{
          fontWeight: 900,
          fontStyle: 'italic',
          fontSize: height * 0.5,
          letterSpacing: '-0.02em',
          lineHeight: 0.92,
          color: c,
          textTransform: 'uppercase',
        }}
      >
        Sport
        <br />
        Chek
      </div>
    </div>
  );
}

export function MarksLogo({ height = 28, light = false }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height,
        padding: `0 ${height * 0.3}px`,
        background: light ? '#fff' : '#111',
        borderRadius: height * 0.16,
        fontWeight: 900,
        fontSize: height * 0.66,
        letterSpacing: '-0.035em',
        color: light ? '#111' : '#fff',
      }}
    >
      Mark<span style={{ color: RED }}>’</span>s
    </div>
  );
}

export const BannerLogo = { ct: CanadianTireLogo, sc: SportChekLogo, mk: MarksLogo };

/** Mastercard-style interlocking circles (generic, used for the "Triangle Mastercard" chip). */
export function CardChip({ width = 34 }) {
  return (
    <svg width={width} height={width * 0.62} viewBox="0 0 34 21" aria-hidden="true">
      <circle cx="12" cy="10.5" r="9" fill="#EB001B" />
      <circle cx="22" cy="10.5" r="9" fill="#F79E1B" />
      <path d="M17 3.4a9 9 0 0 1 0 14.2 9 9 0 0 1 0-14.2Z" fill="#FF5F00" />
    </svg>
  );
}
