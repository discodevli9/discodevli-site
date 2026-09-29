// Foule façon dessin animé Fleischer (années 30) : têtes rondes, yeux "part de tarte", gants blancs, bras en tuyau
const CHAPEAUX = ["melon", "haut", "aucun", "canotier", "aucun", "haut"] as const;

// Pseudo-hasard stable (même résultat serveur et navigateur), arrondi pour éviter les écarts d'affichage
function hasard(n: number) { const x = Math.sin(n * 91.7) * 10000; return Math.round((x - Math.floor(x)) * 100) / 100; }

function Fetard({ x, y, e, i }: { x: number; y: number; e: number; i: number }) {
  const chapeau = CHAPEAUX[i % CHAPEAUX.length];
  const regard = hasard(i) > 0.5 ? 3 : -3;
  return (
    <g transform={`translate(${x} ${y}) scale(${e})`}>
      <g className="fetard" style={{ animationDelay: `${-hasard(i + 3) * 2}s` }}>
        {/* corps */}
        <path d="M-34 120 Q-30 40 0 34 Q30 40 34 120 Z" fill="#111" stroke="#000" strokeWidth="4" />
        <path d="M-8 40 L0 62 L8 40" fill="#eee" stroke="#000" strokeWidth="3" />
        {/* bras baissés / levés (joie) */}
        <g className="bras-bas" fill="none" stroke="#000" strokeWidth="7" strokeLinecap="round">
          <path d="M-26 52 Q-44 80 -38 102" /><path d="M26 52 Q44 80 38 102" />
          <circle cx="-38" cy="106" r="9" fill="#fff" strokeWidth="3.5" /><circle cx="38" cy="106" r="9" fill="#fff" strokeWidth="3.5" />
        </g>
        <g className="bras-haut" fill="none" stroke="#000" strokeWidth="7" strokeLinecap="round">
          <path d="M-26 50 Q-56 20 -48 -20" /><path d="M26 50 Q56 20 48 -20" />
          <circle cx="-48" cy="-26" r="10" fill="#fff" strokeWidth="3.5" /><circle cx="48" cy="-26" r="10" fill="#fff" strokeWidth="3.5" />
        </g>
        {/* tête */}
        <circle cx="0" cy="0" r="30" fill="#f4efe4" stroke="#000" strokeWidth="4" />
        {/* yeux "part de tarte" */}
        {[-10, 10].map((ox) => (
          <g key={ox} transform={`translate(${ox + regard} -6)`}>
            <ellipse rx="6" ry="10" fill="#000" />
            <path d="M0 -3 L4 -9 L6 -2 Z" fill="#fff" />
          </g>
        ))}
        <path className="bouche" d="M-13 10 Q0 22 13 10" fill="none" stroke="#000" strokeWidth="3.5" strokeLinecap="round" />
        <path className="bouche-joie" d="M-15 8 Q0 30 15 8 Z" fill="#000" />
        {chapeau === "melon" && <g fill="#000"><path d="M-22 -18 Q0 -58 22 -18 Z" /><rect x="-30" y="-22" width="60" height="7" rx="3" /></g>}
        {chapeau === "haut" && <g fill="#000"><rect x="-17" y="-66" width="34" height="46" /><rect x="-28" y="-24" width="56" height="7" rx="3" /><rect x="-17" y="-34" width="34" height="6" fill="#fff" /></g>}
        {chapeau === "canotier" && <g fill="#f4efe4" stroke="#000" strokeWidth="3.5"><rect x="-20" y="-40" width="40" height="18" /><rect x="-32" y="-24" width="64" height="6" rx="3" /><rect x="-20" y="-30" width="40" height="5" fill="#000" /></g>}
      </g>
    </g>
  );
}

export default function FouleCartoon({ className = "" }: { className?: string }) {
  const rangs = [
    { y: 150, e: 0.8, n: 13, d: 24 },
    { y: 215, e: 1.05, n: 11, d: 0 },
  ];
  return (
    <svg className={className} viewBox="0 0 1000 300" preserveAspectRatio="xMidYMax slice" aria-hidden>
      {rangs.map((r, ri) => Array.from({ length: r.n }, (_, i) => {
        const x = Math.round(r.d + (i * 1000) / (r.n - 1) + (hasard(i + ri * 20) - 0.5) * 30);
        return <Fetard key={`${ri}-${i}`} x={x} y={Math.round(r.y + hasard(i * 7 + ri) * 14)} e={r.e} i={i + ri * 5} />;
      }))}
    </svg>
  );
}
