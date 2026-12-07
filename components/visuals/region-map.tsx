/**
 * Schematic map of Metro Vancouver — stylized, not survey-accurate.
 * Positions are projected from approximate municipal centroids (lat/long).
 * Only municipalities PrimeCore serves are marked.
 */
import { serviceAreas } from "@/lib/site";

const coords: Record<(typeof serviceAreas)[number], [number, number]> = {
  "West Vancouver": [49.3286, -123.1602],
  "North Vancouver": [49.3200, -123.0724],
  Vancouver: [49.2627, -123.1207],
  Burnaby: [49.2488, -122.9805],
  Coquitlam: [49.2838, -122.7932],
  Richmond: [49.1666, -123.1336],
  Surrey: [49.1050, -122.8250],
};

// bounding box → 600 × 440
const LAT = [49.04, 49.42], LON = [-123.32, -122.66];
export const project = (lat: number, lon: number) =>
  [((lon - LON[0]) / (LON[1] - LON[0])) * 600, ((LAT[1] - lat) / (LAT[1] - LAT[0])) * 440] as const;

// Hand-drawn simplified water bodies (approximate, decorative).
const burrard = "M0 150 C60 160 120 150 170 168 C210 182 250 176 290 178 C330 180 360 172 400 176 L430 170 C450 160 470 150 480 120 L470 115 C455 140 430 158 400 160 C360 164 320 166 290 166 C250 166 210 168 175 150 C130 132 70 140 0 132 Z";
const fraser = "M0 352 C70 348 130 340 175 332 C230 322 270 306 300 292 C330 278 350 258 375 246 C410 232 450 230 480 226 C530 220 570 210 600 204 L600 216 C570 222 530 232 482 238 C452 242 414 246 382 258 C356 270 338 290 306 304 C274 320 232 336 178 346 C130 354 70 362 0 366 Z";

export function RegionMap({ active, onHover }: { active?: string | null; onHover?: (name: string | null) => void }) {
  return (
    <svg viewBox="0 0 600 440" className="h-auto w-full" role="img" aria-label="Schematic map of Metro Vancouver showing PrimeCore's service area: Vancouver, Burnaby, Richmond, Surrey, Coquitlam, North Vancouver and West Vancouver.">
      <defs>
        <pattern id="rm-g" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.6" />
        </pattern>
        <pattern id="rm-w" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <line x1="0" y1="3" x2="6" y2="3" stroke="rgba(137,152,165,0.28)" strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="600" height="440" fill="url(#rm-g)" />
      <g fill="url(#rm-w)" stroke="rgba(137,152,165,0.45)" strokeWidth="0.8">
        <path d={burrard} />
        <path d={fraser} />
      </g>
      {/* latitude ticks */}
      <g fontFamily="var(--font-mono)" fontSize="8" fill="rgba(137,152,165,0.7)" letterSpacing="1">
        <text x="8" y="16">49.42°N</text>
        <text x="8" y="432">49.04°N</text>
        <text x="592" y="16" textAnchor="end">122.66°W</text>
        <text x="250" y="342" textAnchor="middle" opacity="0.6" transform="rotate(-14 250 342)">FRASER RIVER</text>
        <text x="320" y="160" textAnchor="middle" opacity="0.6">BURRARD INLET</text>
      </g>
      {/* service links */}
      <g stroke="#8fe4d3" strokeOpacity="0.22" strokeWidth="0.8" strokeDasharray="2 4">
        {serviceAreas.map((a) => {
          const [x1, y1] = project(...coords.Vancouver);
          const [x2, y2] = project(...coords[a]);
          return a === "Vancouver" ? null : <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} />;
        })}
      </g>
      {serviceAreas.map((a) => {
        const [x, y] = project(...coords[a]);
        const on = active === a;
        const right = a !== "Coquitlam" && a !== "Surrey" && a !== "West Vancouver";
        return (
          <g
            key={a}
            onMouseEnter={() => onHover?.(a)}
            onMouseLeave={() => onHover?.(null)}
            style={{ cursor: onHover ? "pointer" : undefined }}
          >
            <circle cx={x} cy={y} r="18" fill="transparent" />
            {on && <circle cx={x} cy={y} r="6" fill="none" stroke="#8fe4d3" className="animate-pulse-ring" />}
            <circle cx={x} cy={y} r={on ? 5 : 3.6} fill={on ? "#8fe4d3" : "#101923"} stroke="#8fe4d3" strokeWidth="1.3" style={{ transition: "all .3s" }} />
            <text
              x={right ? x + 10 : x - 10}
              y={y + 3.5}
              textAnchor={right ? "start" : "end"}
              fontFamily="var(--font-geist-sans)"
              fontSize="12"
              fontWeight={on ? 600 : 500}
              fill={on ? "#f5f6f3" : "rgba(245,246,243,0.72)"}
              style={{ transition: "all .3s" }}
            >
              {a}
            </text>
          </g>
        );
      })}
      <g transform="translate(560 400)" stroke="rgba(245,246,243,0.5)" fill="none" strokeWidth="0.8">
        <path d="M0 -14 L5 4 L0 0 L-5 4 Z" fill="rgba(245,246,243,0.5)" />
        <text y="16" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8" fill="rgba(245,246,243,0.6)" stroke="none">N</text>
      </g>
    </svg>
  );
}
