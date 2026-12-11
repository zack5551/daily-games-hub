/** Illustration for each game card. Pure SVG so it stays sharp and light. */
export function GameArt({ gameId }: { gameId: string }) {
  switch (gameId) {
    case "rare-crimes":
      return (
        <svg viewBox="0 0 200 120" className="art" aria-hidden="true">
          <rect x="18" y="22" width="96" height="76" rx="6" fill="#f4efe4" transform="rotate(-6 66 60)" />
          <path d="M30 44h60M30 56h70M30 68h44" stroke="#c9bfa9" strokeWidth="5" strokeLinecap="round" transform="rotate(-6 66 60)" />
          <circle cx="128" cy="62" r="30" fill="none" stroke="#0b0b0f" strokeWidth="11" />
          <circle cx="128" cy="62" r="24" fill="rgba(255,255,255,.35)" />
          <path d="m150 84 26 26" stroke="#0b0b0f" strokeWidth="14" strokeLinecap="round" />
          <rect x="0" y="100" width="200" height="14" fill="#ffd23f" transform="rotate(-8 100 107)" />
          <text x="22" y="114" fontSize="10" fontWeight="700" fill="#0b0b0f" transform="rotate(-8 100 107)" fontFamily="Inter, sans-serif">CRIME SCENE · DO NOT CROSS · CRIME SCENE</text>
        </svg>
      );
    case "fake-newsroom":
      return (
        <svg viewBox="0 0 200 120" className="art" aria-hidden="true">
          <rect x="34" y="14" width="132" height="94" rx="6" fill="#f6f4ef" transform="rotate(4 100 60)" />
          <g transform="rotate(4 100 60)">
            <rect x="46" y="26" width="108" height="14" rx="3" fill="#0b0b0f" />
            <path d="M46 52h50M46 62h50M46 72h50M46 82h40" stroke="#bdb8ae" strokeWidth="5" strokeLinecap="round" />
            <rect x="104" y="48" width="50" height="40" rx="4" fill="#ff6b4a" />
          </g>
          <text x="60" y="36" fontSize="10" fontWeight="800" fill="#f6f4ef" transform="rotate(4 100 60)" fontFamily="Inter, sans-serif">BREAKING</text>
        </svg>
      );
    case "benchwarmer":
      return (
        <svg viewBox="0 0 200 120" className="art" aria-hidden="true">
          <rect x="20" y="70" width="160" height="12" rx="6" fill="#0b0b0f" />
          <rect x="34" y="82" width="10" height="26" rx="3" fill="#0b0b0f" />
          <rect x="156" y="82" width="10" height="26" rx="3" fill="#0b0b0f" />
          <circle cx="70" cy="50" r="16" fill="#f6f4ef" />
          <circle cx="104" cy="50" r="16" fill="#f6f4ef" />
          <circle cx="138" cy="50" r="16" fill="#0b0b0f" />
          <text x="132" y="56" fontSize="16" fontWeight="800" fill="#ffb020" fontFamily="Space Grotesk, sans-serif">?</text>
          <ellipse cx="60" cy="108" rx="14" ry="5" fill="#0b0b0f" />
        </svg>
      );
    case "hooked":
      return (
        <svg viewBox="0 0 200 120" className="art" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, r) =>
            Array.from({ length: 10 }).map((__, c) => (
              <rect key={`${r}-${c}`} x={c * 20} y={20 + r * 20} width="20" height="20" fill={(r + c) % 2 ? "rgba(0,0,0,.10)" : "rgba(255,255,255,.08)"} />
            )),
          )}
          <path d="M148 0v54a10 10 0 1 1-10-10" stroke="#0b0b0f" strokeWidth="5" fill="none" strokeLinecap="round" />
          <g transform="translate(48 70)">
            <ellipse cx="0" cy="0" rx="22" ry="13" fill="#ffd23f" />
            <path d="M18 0 34-12v24z" fill="#ffd23f" />
            <circle cx="-10" cy="-3" r="3.5" fill="#0b0b0f" />
          </g>
          <ellipse cx="96" cy="72" rx="12" ry="7" fill="#ffd23f" opacity=".75" />
          <ellipse cx="122" cy="74" rx="9" ry="5" fill="#ffd23f" opacity=".5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 120" className="art" aria-hidden="true">
          <circle cx="100" cy="60" r="34" fill="rgba(0,0,0,.18)" />
          <text x="100" y="72" textAnchor="middle" fontSize="34" fontWeight="700" fill="#0b0b0f" fontFamily="Space Grotesk, sans-serif">?</text>
        </svg>
      );
  }
}
