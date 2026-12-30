import React from "react";
import "../assets/css/visuals.css";

const SCATTERED = [[52, 52], [342, 206], [84, 212], [330, 48], [200, 126]];
const CLUSTERED = [[262, 62], [304, 48], [338, 80], [310, 112], [268, 104]];

const ZONES = [
  { name: "North", points: "0,0 188,0 188,118 0,132", label: [94, 62], color: "#f59e0b" },
  { name: "East Side", points: "188,0 400,0 400,146 188,118", label: [292, 30], color: "#2f9fd8" },
  { name: "Downtown", points: "0,132 188,118 206,260 0,260", label: [98, 196], color: "#8b5cf6" },
  { name: "South", points: "188,118 400,146 400,260 206,260", label: [304, 204], color: "#10b981" },
];

const Pin = ({ x, y, children, color }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M0 14 C-5 5 -13 0 -13 -9 A13 13 0 0 1 13 -9 C13 0 5 5 0 14Z" fill={color} stroke="#fff" strokeWidth="2" />
    <text y="-4" textAnchor="middle" className="zone-map-pin">{children}</text>
  </g>
);

const Route = ({ stops, color }) => (
  <>
    <polyline
      points={stops.map((s) => s.join(",")).join(" ")}
      fill="none"
      stroke={color}
      strokeWidth="3.5"
      strokeDasharray="7 5"
      strokeLinejoin="round"
    />
    {stops.map(([x, y], i) => (
      <Pin key={i} x={x} y={y - 12} color={color}>{i + 1}</Pin>
    ))}
  </>
);

// variant: "scattered" | "clustered" | "zones" | "locked"
const ZoneMap = ({ variant, label }) => {
  const showZones = variant === "zones" || variant === "locked";
  return (
    <svg className="zone-map" viewBox="0 0 400 260" role="img" aria-label={label}>
      <rect width="400" height="260" fill="#e9eff5" />
      <path d="M0 150 C70 130 110 176 176 158 S250 190 292 176 S360 196 400 178 V206 C356 220 320 198 288 204 S230 214 180 186 S70 170 0 180Z" fill="#bfe0f2" />
      <rect x="116" y="24" width="56" height="42" rx="6" fill="#cfe8cf" />
      <rect x="318" y="214" width="60" height="34" rx="6" fill="#cfe8cf" />
      <g stroke="#fff" strokeWidth="7" fill="none">
        <path d="M0 84 H400 M0 232 H400 M30 0 V260 M108 0 V260 M188 0 V260 M246 0 V260 M362 0 V260" />
        <path d="M0 20 L400 140" strokeWidth="10" />
      </g>
      <g stroke="#fff" strokeWidth="3" fill="none">
        <path d="M0 44 H400 M0 116 H400 M68 0 V260 M148 0 V260 M284 0 V260 M322 0 V260" />
      </g>

      {showZones &&
        ZONES.map((z) => {
          const muted = variant === "locked" && z.name !== "East Side";
          const color = muted ? "#64748b" : z.color;
          return (
            <g key={z.name}>
              <polygon points={z.points} fill={color} fillOpacity={muted ? 0.35 : 0.28} stroke={color} strokeWidth="2.5" />
              <g transform={`translate(${z.label[0]} ${z.label[1]})`}>
                <rect x="-46" y="-14" width="92" height="26" rx="13" fill={color} />
                <text y="4" textAnchor="middle" className="zone-map-label">{z.name}</text>
              </g>
            </g>
          );
        })}
      {variant === "locked" && <Pin x={292} y={86} color="#f0384e">1</Pin>}

      {variant === "clustered" && (
        <>
          <ellipse cx="300" cy="76" rx="78" ry="58" fill="#2f9fd8" fillOpacity="0.2" stroke="#2f9fd8" strokeWidth="2.5" />
          <Route stops={CLUSTERED} color="#1580b8" />
        </>
      )}
      {variant === "scattered" && <Route stops={SCATTERED} color="#e0283f" />}
    </svg>
  );
};

export default ZoneMap;
