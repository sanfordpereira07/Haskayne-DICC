import React, { useMemo } from 'react';
import qrcode from 'qrcode-generator';

/** Real, scannable QR code that encodes a harmless demonstration string. */
export default function Qr({ text, size = 128 }) {
  const { n, d } = useMemo(() => {
    const q = qrcode(0, 'M');
    q.addData(text);
    q.make();
    const n = q.getModuleCount();
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 2} ${r + 2}h1v1h-1z`;
    return { n, d };
  }, [text]);
  return (
    <svg viewBox={`0 0 ${n + 4} ${n + 4}`} width={size} height={size} shapeRendering="crispEdges" role="img" aria-label="Demonstration QR code">
      <rect width={n + 4} height={n + 4} fill="#fff" />
      <path d={d} fill="#111114" />
    </svg>
  );
}
