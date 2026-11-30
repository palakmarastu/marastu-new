/**
 * "Growth signal" composition: concentric search-radar rings with orbiting
 * discipline nodes feeding a rising bar stack in the centre — strategy,
 * creativity and technology converging into measurable growth.
 */
const nodes = [
  { label: "SEO", a: -120, c: "var(--lime)" },
  { label: "GA4", a: -30, c: "var(--accent)" },
  { label: "Paid Media", a: 60, c: "var(--rose)" },
  { label: "Links", a: 150, c: "var(--primary-foreground)" },
];
const bars = [70, 105, 92, 140, 175, 220];

export function HeroGraphic({ y = 0 }: { y?: number }) {
  return (
    <div className="relative aspect-square w-full" style={{ transform: `translateY(${y * -0.05}px)` }}>
      <svg viewBox="0 0 540 540" className="h-full w-full overflow-visible" role="img" aria-label="Marketing disciplines orbiting a rising growth chart">
        <defs>
          <linearGradient id="hg-bar" x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor="var(--accent)" stopOpacity=".35" /><stop offset="1" stopColor="var(--lime)" /></linearGradient>
          <radialGradient id="hg-glow"><stop offset="0" stopColor="var(--lime)" stopOpacity=".35" /><stop offset="1" stopColor="var(--lime)" stopOpacity="0" /></radialGradient>
          <linearGradient id="hg-sweep" x1="0" x2="1"><stop offset="0" stopColor="var(--accent)" stopOpacity="0" /><stop offset="1" stopColor="var(--accent)" stopOpacity=".35" /></linearGradient>
        </defs>
        <circle cx="270" cy="270" r="240" fill="url(#hg-glow)" />
        {[230, 180, 130].map((r, i) => <circle key={r} cx="270" cy="270" r={r} fill="none" stroke="currentColor" strokeOpacity={0.1 + i * 0.06} strokeDasharray={i === 1 ? "3 7" : undefined} />)}
        {/* radar sweep */}
        <g className="animate-spin-slow" style={{ transformOrigin: "270px 270px", animationDuration: "14s" }}>
          <path d="M270 270 L500 270 A230 230 0 0 0 432.6 107.4 Z" fill="url(#hg-sweep)" />
        </g>
        {/* bars */}
        <g>
          <line x1="180" y1="340" x2="360" y2="340" stroke="currentColor" strokeOpacity=".4" />
          {bars.map((h, i) => (
            <rect key={i} x={186 + i * 29} y={340 - h * 0.7} width="18" height={h * 0.7} fill="url(#hg-bar)" className="hero-grow" style={{ animationDelay: `${0.3 + i * 0.1}s` }} />
          ))}
          <path d="M195 285 L224 262 L253 272 L282 236 L311 212 L340 180" fill="none" stroke="var(--rose)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="hero-draw" />
          <circle cx="340" cy="180" r="7" fill="var(--rose)" className="hero-pop" style={{ animationDelay: "1.6s" }} />
          <circle cx="340" cy="180" r="18" fill="none" stroke="var(--rose)" className="hero-ping" />
        </g>
        {/* orbiting nodes */}
        <g className="animate-spin-slow" style={{ transformOrigin: "270px 270px", animationDuration: "60s" }}>
          {nodes.map((n) => {
            const rad = (n.a * Math.PI) / 180, x = 270 + Math.cos(rad) * 230, yy = 270 + Math.sin(rad) * 230;
            return (
              <g key={n.label} transform={`translate(${x} ${yy})`}>
                <line x1="0" y1="0" x2={(270 - x) * 0.25} y2={(270 - yy) * 0.25} stroke={n.c} strokeOpacity=".6" />
                <g className="hero-counter" style={{ animationDuration: "60s" }}>
                  <rect x={-n.label.length * 4.6 - 14} y="-15" width={n.label.length * 9.2 + 28} height="30" rx="15" fill="var(--ink)" stroke={n.c} strokeOpacity=".8" />
                  <circle cx={-n.label.length * 4.6 - 3} cy="0" r="3.5" fill={n.c} />
                  <text x="5" y="4.5" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="currentColor">{n.label}</text>
                </g>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
