import type { ReactElement } from "react";
/**
 * Isometric wireframe of a commercial tower with one floor plate "exploded"
 * out to show a cleaning route — an original hero visual that communicates
 * facility mapping without inventing data.
 */
const C = Math.cos(Math.PI / 6);
const S = Math.sin(Math.PI / 6);
const U = 22; // px per unit
const pt = (x: number, y: number, z: number, ox = 0, oy = 0) =>
  [(x - y) * C * U + ox, (x + y) * S * U - z * U + oy] as const;
const poly = (pts: (readonly [number, number])[]) => pts.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

// deterministic pseudo-random for lit windows
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function Building({ className }: { className?: string }) {
  const W = 9, D = 6, FLOORS = 16, FH = 1.25;
  const H = FLOORS * FH;
  const EX = 9; // exploded floor index
  const ox = 310, oy = 530;
  const P = (x: number, y: number, z: number) => pt(x, y, z, ox, oy);

  const lines: ReactElement[] = [];
  const lit: ReactElement[] = [];

  for (let f = 0; f <= FLOORS; f++) {
    const z = f * FH;
    lines.push(<polyline key={`fl${f}`} points={poly([P(0, D, z), P(W, D, z), P(W, 0, z)])} />);
  }
  for (let x = 0; x <= W; x++) lines.push(<line key={`mx${x}`} x1={P(x, D, 0)[0]} y1={P(x, D, 0)[1]} x2={P(x, D, H)[0]} y2={P(x, D, H)[1]} opacity={x % 3 ? 0.45 : 1} />);
  for (let y = 0; y <= D; y++) lines.push(<line key={`my${y}`} x1={P(W, y, 0)[0]} y1={P(W, y, 0)[1]} x2={P(W, y, H)[0]} y2={P(W, y, H)[1]} opacity={y % 3 ? 0.45 : 1} />);

  let k = 0;
  for (let f = 0; f < FLOORS; f++) {
    for (let x = 0; x < W; x++) {
      k++;
      if (rnd(k) > 0.82 && f !== EX) {
        const z0 = f * FH + 0.15, z1 = (f + 1) * FH - 0.15;
        lit.push(<polygon key={`la${k}`} points={poly([P(x + 0.1, D, z0), P(x + 0.9, D, z0), P(x + 0.9, D, z1), P(x + 0.1, D, z1)])} />);
      }
    }
    for (let y = 0; y < D; y++) {
      k++;
      if (rnd(k) > 0.86 && f !== EX) {
        const z0 = f * FH + 0.15, z1 = (f + 1) * FH - 0.15;
        lit.push(<polygon key={`lb${k}`} points={poly([P(W, y + 0.1, z0), P(W, y + 0.9, z0), P(W, y + 0.9, z1), P(W, y + 0.1, z1)])} />);
      }
    }
  }

  // exploded plate, shifted out along -y (towards viewer's right/up)
  const zE = EX * FH;
  const sx = -7.5, sy = -1.5, lift = 4.5;
  const E = (x: number, y: number) => pt(x + sx, y + sy, zE + lift, ox, oy);
  const plateRooms: [number, number, number, number][] = [
    [0, 0, 3, 2.5], [3, 0, 2.5, 2.5], [5.5, 0, 3.5, 3.4], [0, 2.5, 2, 3.5], [2, 3.4, 3.5, 2.6], [5.5, 3.4, 3.5, 2.6],
  ];
  const route: [number, number][] = [[1, 4.5], [1, 3], [4.2, 3], [7.2, 3], [7.2, 4.7], [3.7, 4.7]];

  return (
    <svg viewBox="50 20 470 730" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="bfade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5f6f3" stopOpacity="0.9" />
          <stop offset="1" stopColor="#f5f6f3" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="faceA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1f3242" stopOpacity="0.9" />
          <stop offset="1" stopColor="#101923" stopOpacity="0.4" />
        </linearGradient>
      </defs>
      <radialGradient id="gfade" cx="0.5" cy="0.78" r="0.45">
        <stop offset="0" stopColor="#fff" />
        <stop offset="1" stopColor="#000" />
      </radialGradient>
      <mask id="gmask"><rect width="660" height="800" fill="url(#gfade)" /></mask>
      {/* ground grid */}
      <g stroke="rgba(255,255,255,0.07)" strokeWidth="0.6" mask="url(#gmask)">
        {Array.from({ length: 15 }, (_, i) => {
          const a = P(-3 + i, -3, 0), b = P(-3 + i, D + 6, 0);
          const c = P(-3, -3 + i * 0.85, 0), d = P(W + 6, -3 + i * 0.85, 0);
          return (
            <g key={i}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
              <line x1={c[0]} y1={c[1]} x2={d[0]} y2={d[1]} />
            </g>
          );
        })}
      </g>
      {/* faces */}
      <polygon points={poly([P(0, D, 0), P(W, D, 0), P(W, D, H), P(0, D, H)])} fill="url(#faceA)" />
      <polygon points={poly([P(W, 0, 0), P(W, D, 0), P(W, D, H), P(W, 0, H)])} fill="#101923" fillOpacity="0.55" />
      <polygon points={poly([P(0, 0, H), P(W, 0, H), P(W, D, H), P(0, D, H)])} fill="#1f3242" fillOpacity="0.6" />
      <g fill="#f5f6f3" fillOpacity="0.16">{lit}</g>
      <g stroke="url(#bfade)" strokeWidth="0.6">{lines}</g>
      <polyline points={poly([P(0, D, H), P(0, 0, H), P(W, 0, H)])} stroke="#f5f6f3" strokeOpacity="0.7" strokeWidth="0.8" />
      {/* highlighted floor on tower */}
      <polygon points={poly([P(0, D, zE), P(W, D, zE), P(W, D, zE + FH), P(0, D, zE + FH)])} fill="#8fe4d3" fillOpacity="0.12" stroke="#8fe4d3" strokeOpacity="0.8" strokeWidth="0.8" />
      <polygon points={poly([P(W, 0, zE), P(W, D, zE), P(W, D, zE + FH), P(W, 0, zE + FH)])} fill="#8fe4d3" fillOpacity="0.06" stroke="#8fe4d3" strokeOpacity="0.5" strokeWidth="0.8" />
      {/* leader lines */}
      <g stroke="#8fe4d3" strokeOpacity="0.45" strokeWidth="0.6" strokeDasharray="2 4">
        {[[0, 0], [W, 0], [0, D]].map(([x, y], i) => {
          const a = P(x, y, zE), b = E(x, y);
          return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />;
        })}
      </g>
      {/* exploded plate */}
      <polygon points={poly([E(0, 0), E(W, 0), E(W, D), E(0, D)])} fill="#101923" fillOpacity="0.85" stroke="#f5f6f3" strokeOpacity="0.85" strokeWidth="1.1" />
      <g stroke="#f5f6f3" strokeOpacity="0.35" strokeWidth="0.6">
        {plateRooms.map(([x, y, w, h], i) => (
          <polygon key={i} points={poly([E(x, y), E(x + w, y), E(x + w, y + h), E(x, y + h)])} />
        ))}
      </g>
      <polyline points={poly(route.map(([x, y]) => E(x, y)))} stroke="#8fe4d3" strokeWidth="1.4" className="animate-route" strokeLinejoin="round" />
      {route.filter((_, i) => i % 2 === 1 || i === route.length - 1).map(([x, y], i) => {
        const [cx, cy] = E(x, y);
        return <circle key={i} cx={cx} cy={cy} r="3.2" fill="#101923" stroke="#8fe4d3" strokeWidth="1.2" />;
      })}
      {(() => {
        const [cx, cy] = E(1, 4.5);
        return <circle cx={cx} cy={cy} r="4" stroke="#8fe4d3" className="animate-pulse-ring" />;
      })()}
      {/* annotations */}
      <g fontFamily="var(--font-mono)" fontSize="9" letterSpacing="1.4" fill="#8998a5">
        {(() => {
          const [ax, ay] = E(0, 0);
          return (
            <>
              <line x1={ax} y1={ay} x2={ax - 10} y2={ay - 34} stroke="#8998a5" strokeOpacity="0.5" strokeWidth="0.6" />
              <text x={ax - 10} y={ay - 40} textAnchor="middle" fill="#f5f6f3" fillOpacity="0.8">LEVEL 09</text>
              <text x={ax - 10} y={ay - 52} textAnchor="middle">SCOPE / ROUTE</text>
            </>
          );
        })()}
        {(() => {
          const [bx, by] = P(W, D, 0);
          return <text x={bx - 4} y={by + 26} textAnchor="middle">GROUND · ENTRY</text>;
        })()}
      </g>
    </svg>
  );
}
