import React from 'react';

/* Simple flat product & category illustrations (64×64 grid). */

export function TireArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="27" fill="#1c1c1f" />
      <circle cx="32" cy="32" r="27" fill="none" stroke="#3b3b40" strokeWidth="2" strokeDasharray="3 3.2" />
      <circle cx="32" cy="32" r="17.5" fill="#d9dbe0" />
      <circle cx="32" cy="32" r="17.5" fill="none" stroke="#aeb1b9" strokeWidth="1.5" />
      <circle cx="32" cy="32" r="6.5" fill="#D6202B" />
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx={32 + 11.5 * Math.cos(((a - 90) * Math.PI) / 180)} cy={32 + 11.5 * Math.sin(((a - 90) * Math.PI) / 180)} r="1.8" fill="#6d7079" />
      ))}
    </svg>
  );
}

export function BallArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="26" fill="#fff" stroke="#1c1c1f" strokeWidth="2.4" />
      <path d="m32 20 10.5 7.6-4 12.4H25.5l-4-12.4Z" fill="#1c1c1f" />
      <path d="M32 20V8.5M42.5 27.6l11-3.6M38.5 40l7 9.6M25.5 40l-7 9.6M21.5 27.6 10.5 24" stroke="#1c1c1f" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function JacketArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M22 8 8 16l4 14 6-2v28h28V28l6 2 4-14-14-8c-2 4-6 6-10 6s-8-2-10-6Z" fill="#1c1c1f" />
      <path d="M32 14v42" stroke="#D6202B" strokeWidth="2.6" />
      <path d="M12 30l6-2M52 30l-6-2" stroke="#3b3b40" strokeWidth="2" />
      <rect x="21" y="42" width="8" height="2.6" rx="1.3" fill="#3b3b40" />
      <rect x="35" y="42" width="8" height="2.6" rx="1.3" fill="#3b3b40" />
    </svg>
  );
}

export function WasherFluidArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M19 20c0-3 2-5 5-5h9l4 4h8c2 0 4 2 4 4v29c0 2-2 4-4 4H23c-2.200 0-4-1.800-4-4Z" fill="#2f7fd8" />
      <path d="M22 20c0-1.600 1.200-3 3-3h7.500l3.500 3.500H46" fill="none" stroke="#1d5fb0" strokeWidth="1.600" />
      <rect x="21" y="8" width="11" height="9" rx="2" fill="#D6202B" />
      <path d="M26 8v-2" stroke="#D6202B" strokeWidth="3" strokeLinecap="round" />
      <rect x="22.500" y="29" width="25" height="19" rx="3" fill="#fff" />
      <path d="M27 36h16M27 41h10" stroke="#2f7fd8" strokeWidth="2.400" strokeLinecap="round" />
      <path d="M42 22c0 2-2 3-2 5" stroke="#bfe0ff" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function WiperArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M6 44c10-16 42-16 52 0" fill="none" stroke="#1c1c1f" strokeWidth="5.500" strokeLinecap="round" />
      <path d="M6 44c10-16 42-16 52 0" fill="none" stroke="#6d7079" strokeWidth="1.200" strokeLinecap="round" strokeDasharray="1 4" />
      <path d="M32 29.500V16" stroke="#6d7079" strokeWidth="3.600" strokeLinecap="round" />
      <circle cx="32" cy="14.500" r="4.200" fill="#D6202B" />
      <path d="M12 52h40" stroke="#c9ccd3" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 56h28" stroke="#dcdee3" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BottleArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect x="25" y="5" width="14" height="8" rx="2.500" fill="#1c1c1f" />
      <rect x="27" y="13" width="10" height="4" fill="#9a9da6" />
      <path d="M24 19c0-2 1.500-3 3.500-3h9c2 0 3.500 1 3.500 3v36c0 2.200-1.800 4-4 4H28c-2.200 0-4-1.800-4-4Z" fill="#D6202B" />
      <rect x="24" y="30" width="16" height="12" fill="#fff" opacity=".92" />
      <path d="M28 36h8" stroke="#D6202B" strokeWidth="2.400" strokeLinecap="round" />
      <path d="M28 21v31" stroke="#fff" opacity=".25" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SocksArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M20 8h18v26l12 8c4 3 3 10-2 11l-6 1c-3 .6-6-.4-8-2.600L18 38c-1.300-1.500-2-3-2-5Z" fill="#e9eaee" stroke="#c4c7ce" strokeWidth="1.600" strokeLinejoin="round" />
      <rect x="20" y="8" width="18" height="8" fill="#D6202B" />
      <path d="M20 22h18" stroke="#D6202B" strokeWidth="2.400" />
      <path d="M44 47c2 .6 4 .2 5-1.400" stroke="#1c1c1f" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function GlovesArt({ size = 64 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <path d="M22 56V34l-6-7c-2-2.500 1.500-5.500 4-3.500l4 3.500V14c0-3 4-3 4 0v12V11c0-3 4-3 4 0v15V13c0-3 4-3 4 0v14V18c0-3 4-3 4 0v22c0 8-3 14-10 16Z" fill="#1c1c1f" />
      <rect x="21" y="48" width="22" height="9" rx="2.500" fill="#D6202B" />
      <path d="M28 20v8M34 18v10M40 24v6" stroke="#3b3b40" strokeWidth="1.600" strokeLinecap="round" />
    </svg>
  );
}

export const ART = {
  tire: TireArt,
  ball: BallArt,
  jacket: JacketArt,
  washer: WasherFluidArt,
  wiper: WiperArt,
  bottle: BottleArt,
  socks: SocksArt,
  gloves: GlovesArt,
};
