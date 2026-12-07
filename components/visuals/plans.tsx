/**
 * Architectural floor-plan "plates" — original, code-drawn visuals used across
 * the site. They read as facility mapping / scope-of-work diagrams and act as
 * the fallback whenever a photograph has not been supplied in /public/images.
 */
import { clsx } from "clsx";

export type PlanKey = "office" | "clinic" | "retail" | "janitorial" | "warehouse" | "common";

type Room = { x: number; y: number; w: number; h: number; label?: string; hatch?: boolean };
type Plan = { title: string; ref: string; rooms: Room[]; route: [number, number][]; checks: [number, number][] };

// All plans live on a 400 × 250 drawing grid (outer wall inset 20).
export const plans: Record<PlanKey, Plan> = {
  office: {
    title: "Typical office floor",
    ref: "PC-OF-01",
    rooms: [
      { x: 20, y: 20, w: 90, h: 70, label: "RECEPTION" },
      { x: 110, y: 20, w: 70, h: 70, label: "BOARDROOM" },
      { x: 180, y: 20, w: 60, h: 70, label: "MEETING" },
      { x: 240, y: 20, w: 140, h: 120, label: "OPEN OFFICE" },
      { x: 20, y: 90, w: 60, h: 140, label: "KITCHEN" },
      { x: 80, y: 150, w: 70, h: 80, label: "WC", hatch: true },
      { x: 150, y: 150, w: 90, h: 80, label: "OFFICES" },
      { x: 240, y: 140, w: 140, h: 90, label: "WORKSTATIONS" },
    ],
    route: [[60, 105], [60, 120], [195, 120], [195, 110], [300, 110], [300, 185], [190, 185], [115, 185], [115, 120]],
    checks: [[60, 120], [195, 110], [300, 110], [300, 185], [115, 185]],
  },
  clinic: {
    title: "Clinic suite",
    ref: "PC-MD-02",
    rooms: [
      { x: 20, y: 20, w: 120, h: 90, label: "WAITING" },
      { x: 140, y: 20, w: 60, h: 90, label: "RECEPTION" },
      { x: 200, y: 20, w: 60, h: 80, label: "OP 1" },
      { x: 260, y: 20, w: 60, h: 80, label: "OP 2" },
      { x: 320, y: 20, w: 60, h: 80, label: "OP 3" },
      { x: 20, y: 150, w: 70, h: 80, label: "WC", hatch: true },
      { x: 90, y: 150, w: 90, h: 80, label: "STAFF" },
      { x: 180, y: 150, w: 80, h: 80, label: "STERI" , hatch: true },
      { x: 260, y: 150, w: 120, h: 80, label: "OFFICE" },
    ],
    route: [[80, 75], [80, 130], [230, 130], [290, 130], [350, 130], [350, 190], [135, 190], [55, 190]],
    checks: [[80, 75], [230, 130], [350, 130], [135, 190], [55, 190]],
  },
  retail: {
    title: "Retail unit",
    ref: "PC-RT-03",
    rooms: [
      { x: 20, y: 20, w: 260, h: 150, label: "SALES FLOOR" },
      { x: 280, y: 20, w: 100, h: 70, label: "FITTING" },
      { x: 280, y: 90, w: 100, h: 80, label: "CASH WRAP" },
      { x: 20, y: 170, w: 150, h: 60, label: "STOCKROOM" },
      { x: 170, y: 170, w: 110, h: 60, label: "STAFF" },
      { x: 280, y: 170, w: 100, h: 60, label: "WC", hatch: true },
    ],
    route: [[40, 40], [250, 40], [250, 140], [60, 140], [60, 80], [200, 80], [330, 55], [330, 130], [225, 200], [95, 200]],
    checks: [[40, 40], [250, 140], [330, 55], [225, 200], [95, 200]],
  },
  janitorial: {
    title: "Multi-tenant level",
    ref: "PC-JN-04",
    rooms: [
      { x: 20, y: 20, w: 110, h: 90, label: "SUITE 101" },
      { x: 130, y: 20, w: 110, h: 90, label: "SUITE 102" },
      { x: 240, y: 20, w: 140, h: 90, label: "SUITE 103" },
      { x: 20, y: 140, w: 140, h: 90, label: "SUITE 104" },
      { x: 160, y: 140, w: 60, h: 90, label: "WC", hatch: true },
      { x: 220, y: 140, w: 70, h: 90, label: "CORE" , hatch: true },
      { x: 290, y: 140, w: 90, h: 90, label: "SUITE 105" },
    ],
    route: [[30, 125], [370, 125], [370, 185], [335, 185], [335, 125], [190, 125], [190, 185], [90, 185], [90, 125]],
    checks: [[75, 125], [185, 125], [310, 125], [335, 185], [190, 185], [90, 185]],
  },
  warehouse: {
    title: "Industrial unit — office & amenity",
    ref: "PC-WH-05",
    rooms: [
      { x: 20, y: 20, w: 100, h: 80, label: "SITE OFFICE" },
      { x: 20, y: 100, w: 100, h: 70, label: "LUNCHROOM" },
      { x: 20, y: 170, w: 50, h: 60, label: "WC", hatch: true },
      { x: 70, y: 170, w: 50, h: 60, label: "LOCKERS" },
      { x: 120, y: 20, w: 260, h: 210, label: "WAREHOUSE FLOOR (EXCLUDED)", hatch: true },
    ],
    route: [[45, 60], [95, 60], [95, 135], [45, 135], [45, 200], [95, 200]],
    checks: [[45, 60], [95, 135], [45, 200], [95, 200]],
  },
  common: {
    title: "Lobby & common areas",
    ref: "PC-CA-06",
    rooms: [
      { x: 20, y: 20, w: 170, h: 120, label: "LOBBY" },
      { x: 190, y: 20, w: 60, h: 60, label: "MAIL" },
      { x: 190, y: 80, w: 60, h: 60, label: "ELEV", hatch: true },
      { x: 250, y: 20, w: 130, h: 120, label: "AMENITY" },
      { x: 20, y: 170, w: 80, h: 60, label: "STAIR", hatch: true },
      { x: 100, y: 170, w: 140, h: 60, label: "TENANT" },
      { x: 240, y: 170, w: 70, h: 60, label: "WC", hatch: true },
      { x: 310, y: 170, w: 70, h: 60, label: "WASTE" },
    ],
    route: [[60, 125], [60, 60], [150, 60], [150, 125], [220, 50], [220, 155], [315, 155], [315, 80], [345, 200], [275, 200], [60, 200]],
    checks: [[60, 60], [150, 125], [220, 50], [315, 80], [275, 200], [60, 200]],
  },
};

export function FloorPlan({
  plan,
  tone = "dark",
  className,
  animate = true,
  showMeta = true,
}: {
  plan: PlanKey;
  tone?: "dark" | "light";
  className?: string;
  animate?: boolean;
  showMeta?: boolean;
}) {
  const p = plans[plan];
  const dark = tone === "dark";
  const wall = dark ? "rgba(245,246,243,0.78)" : "rgba(16,25,35,0.85)";
  const thin = dark ? "rgba(245,246,243,0.32)" : "rgba(16,25,35,0.35)";
  const label = dark ? "rgba(245,246,243,0.55)" : "rgba(16,25,35,0.55)";
  const grid = dark ? "rgba(255,255,255,0.05)" : "rgba(16,25,35,0.06)";
  const accent = dark ? "#8fe4d3" : "#2f8f7d";
  const id = `pl-${plan}-${tone}`;
  const d = p.route.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");

  return (
    <svg viewBox="0 0 400 270" className={clsx("block h-auto w-full", className)} role="img" aria-label={`Illustrative floor plan: ${p.title}`}>
      <defs>
        <pattern id={`${id}-g`} width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M10 0H0V10" fill="none" stroke={grid} strokeWidth="0.5" />
        </pattern>
        <pattern id={`${id}-h`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={thin} strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="400" height="270" fill={`url(#${id}-g)`} />
      {p.rooms.map((r, i) => (
        <g key={i}>
          <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={r.hatch ? `url(#${id}-h)` : "none"} stroke={thin} strokeWidth="0.8" />
          {r.label && (
            <text x={r.x + 5} y={r.y + 11} fontSize="6" fontFamily="var(--font-mono)" letterSpacing="0.8" fill={label}>
              {r.label}
            </text>
          )}
        </g>
      ))}
      <rect x="20" y="20" width="360" height="210" fill="none" stroke={wall} strokeWidth="2.2" />
      {/* door gaps */}
      <line x1="40" y1="230" x2="62" y2="230" stroke={dark ? "#101923" : "#f5f6f3"} strokeWidth="3" />
      {/* dimension line */}
      {showMeta && (
        <g stroke={thin} strokeWidth="0.6" fill={label} fontFamily="var(--font-mono)" fontSize="6">
          <line x1="20" y1="248" x2="380" y2="248" />
          <line x1="20" y1="244" x2="20" y2="252" />
          <line x1="380" y1="244" x2="380" y2="252" />
          <text x="22" y="262" stroke="none" letterSpacing="0.8">{p.ref}</text>
          <text x="378" y="262" stroke="none" textAnchor="end" letterSpacing="0.8">ILLUSTRATIVE · NOT TO SCALE</text>
        </g>
      )}
      <path d={d} fill="none" stroke={accent} strokeWidth="1.4" strokeLinejoin="round" className={animate ? "animate-route" : undefined} strokeDasharray={animate ? undefined : "6 10"} />
      {p.checks.map(([x, y], i) => (
        <g key={i}>
          {animate && i === 0 && <circle cx={x} cy={y} r="4" fill="none" stroke={accent} className="animate-pulse-ring" />}
          <circle cx={x} cy={y} r="3" fill={dark ? "#101923" : "#f5f6f3"} stroke={accent} strokeWidth="1.2" />
          <text x={x + 6} y={y - 5} fontSize="5.5" fontFamily="var(--font-mono)" fill={accent}>{String(i + 1).padStart(2, "0")}</text>
        </g>
      ))}
    </svg>
  );
}
