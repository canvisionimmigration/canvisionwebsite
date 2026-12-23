import type { FlagCode } from '@/lib/content';

// Lightweight SVG flags (no image downloads, always sharp).
// All flags use the same 2:1 frame so every destination looks equal.

function star(cx: number, cy: number, r: number, points = 5, inner = 0.4) {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(2)},${(cy + rad * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(' ');
}

function UnionJack() {
  return (
    <g>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </g>
  );
}

const leaf = [
  [0, -0.5], [0.08, -0.33], [0.2, -0.38], [0.15, -0.12], [0.32, -0.25], [0.36, -0.15], [0.48, -0.18], [0.42, -0.02],
  [0.5, 0.04], [0.27, 0.2], [0.3, 0.3], [0.03, 0.27], [0.03, 0.5], [-0.03, 0.5], [-0.03, 0.27], [-0.3, 0.3], [-0.27, 0.2],
  [-0.5, 0.04], [-0.42, -0.02], [-0.48, -0.18], [-0.36, -0.15], [-0.32, -0.25], [-0.15, -0.12], [-0.2, -0.38], [-0.08, -0.33],
]
  .map(([x, y]) => `${30 + x * 20},${15 + y * 20}`)
  .join(' ');

const labels: Record<FlagCode, string> = {
  ca: 'Flag of Canada', au: 'Flag of Australia', gb: 'Flag of the United Kingdom', us: 'Flag of the United States',
  nz: 'Flag of New Zealand', eu: 'Flag of the European Union', world: 'Globe symbol for other countries',
};

export default function Flag({ code, className = 'h-8 w-16' }: { code: FlagCode; className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={`${className} overflow-hidden rounded-[4px] shadow-[0_0_0_1px_rgb(7_27_70/0.12)]`} role="img" aria-label={labels[code]} preserveAspectRatio="xMidYMid slice">
      {code === 'ca' && (
        <g>
          <rect width="60" height="30" fill="#fff" />
          <rect width="15" height="30" fill="#D52B1E" />
          <rect x="45" width="15" height="30" fill="#D52B1E" />
          <polygon points={leaf} fill="#D52B1E" />
        </g>
      )}
      {code === 'gb' && <UnionJack />}
      {(code === 'au' || code === 'nz') && (
        <g>
          <rect width="60" height="30" fill="#012169" />
          <g transform="scale(0.5)"><UnionJack /></g>
          {code === 'au' ? (
            <g fill="#fff">
              <polygon points={star(15, 22.5, 4.2, 7, 0.45)} />
              <polygon points={star(45, 25.5, 2.2, 7, 0.45)} />
              <polygon points={star(37.5, 14, 2.2, 7, 0.45)} />
              <polygon points={star(45, 5, 2.2, 7, 0.45)} />
              <polygon points={star(51.5, 11.5, 2.2, 7, 0.45)} />
              <polygon points={star(48, 16.5, 1.2, 5, 0.45)} />
            </g>
          ) : (
            <g fill="#C8102E" stroke="#fff" strokeWidth="0.6">
              <polygon points={star(45, 24.5, 2.4)} />
              <polygon points={star(39.5, 13.5, 2.1)} />
              <polygon points={star(45, 6, 2)} />
              <polygon points={star(50.5, 11.5, 2.1)} />
            </g>
          )}
        </g>
      )}
      {code === 'us' && (
        <g>
          <rect width="60" height="30" fill="#fff" />
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} y={(i * 2 * 30) / 13} width="60" height={30 / 13} fill="#B22234" />
          ))}
          <rect width="26" height={(30 / 13) * 7} fill="#3C3B6E" />
          <g fill="#fff">
            {Array.from({ length: 5 }, (_, r) =>
              Array.from({ length: 6 }, (_, c) => <circle key={`${r}-${c}`} cx={2.4 + c * 4.2} cy={1.9 + r * 3.1} r="0.75" />),
            )}
          </g>
        </g>
      )}
      {code === 'eu' && (
        <g>
          <rect width="60" height="30" fill="#003399" />
          <g fill="#FFCC00">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (Math.PI / 6) * i;
              return <polygon key={i} points={star(30 + 9 * Math.sin(a), 15 - 9 * Math.cos(a), 1.6)} />;
            })}
          </g>
        </g>
      )}
      {code === 'world' && (
        <g>
          <rect width="60" height="30" fill="#071B46" />
          <g fill="none" stroke="#fff" strokeWidth="1" opacity="0.9">
            <circle cx="30" cy="15" r="10" />
            <ellipse cx="30" cy="15" rx="4.5" ry="10" />
            <path d="M20 15h20M21.5 10h17M21.5 20h17" />
          </g>
          <path d="M44 9 l8 -3 -2 3 z" fill="#D71920" />
        </g>
      )}
    </svg>
  );
}
