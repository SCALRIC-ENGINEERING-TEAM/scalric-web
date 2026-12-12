import type { CountryCode } from '@/lib/countries';

/**
 * Small inline SVG flags. Emoji flags do not render on Windows (they show as letters),
 * and images would add requests, so the four flags we need are drawn here.
 * Decorative: the country name always sits next to it as text.
 */

/** Points of a star with `n` points, centred on (cx, cy). */
function star(cx: number, cy: number, r: number, n = 5, inner = 0.4) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const radius = i % 2 === 0 ? r : r * inner;
    const angle = (Math.PI * i) / n - Math.PI / 2;
    pts.push(
      `${(cx + radius * Math.cos(angle)).toFixed(2)},${(cy + radius * Math.sin(angle)).toFixed(2)}`,
    );
  }
  return pts.join(' ');
}

function UnionJack({
  x = 0,
  y = 0,
  w = 24,
  h = 16,
}: {
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}) {
  return (
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 24 16" preserveAspectRatio="none">
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#fff" strokeWidth="3.2" />
      <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0V16M0 8H24" stroke="#fff" strokeWidth="5.4" />
      <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3.2" />
    </svg>
  );
}

function Flag({ code }: { code: CountryCode }) {
  switch (code) {
    case 'us':
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect key={i} y={i * (16 / 13)} width="24" height={16 / 13} fill="#B22234" />
          ))}
          <rect width="10.5" height={16 * (7 / 13)} fill="#3C3B6E" />
          {[2, 5, 8].flatMap((x) =>
            [1.6, 3.8, 6].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="0.55" fill="#fff" />
            )),
          )}
        </>
      );
    case 'uk':
      return <UnionJack />;
    case 'au':
      return (
        <>
          <rect width="24" height="16" fill="#012169" />
          <UnionJack w={12} h={8} />
          <polygon points={star(6, 12.2, 2.6, 7, 0.5)} fill="#fff" />
          <polygon points={star(18, 3.2, 1.1)} fill="#fff" />
          <polygon points={star(14.6, 7.2, 1.1)} fill="#fff" />
          <polygon points={star(21, 7, 1.1)} fill="#fff" />
          <polygon points={star(18, 13, 1.1)} fill="#fff" />
        </>
      );
    case 'in':
      return (
        <>
          <rect width="24" height="16" fill="#fff" />
          <rect width="24" height="5.34" fill="#FF9933" />
          <rect y="10.66" width="24" height="5.34" fill="#138808" />
          <circle cx="12" cy="8" r="2.2" fill="none" stroke="#000080" strokeWidth="0.55" />
          <circle cx="12" cy="8" r="0.45" fill="#000080" />
        </>
      );
  }
}

export function CountryFlag({ code, className = '' }: { code: CountryCode; className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 24 16"
      preserveAspectRatio="xMidYMid slice"
      className={`size-5 shrink-0 overflow-hidden rounded-[4px] ring-1 ring-inset ring-black/15 ${className}`}
    >
      <Flag code={code} />
    </svg>
  );
}
