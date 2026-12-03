import { INDUSTRY_COLORS } from '@/lib/site/industry-colors';
import type { Industry } from '@/lib/site/catalog';

type Template = 'calendar' | 'chart' | 'chat' | 'document' | 'phone' | 'list';

/** Which kind of screen suits a product, picked from its name. Falls back to a list view. */
function templateFor(slug: string, kind: 'saas' | 'ai_native'): Template {
  const s = slug.toLowerCase();
  if (/voice|receptionist|assistant|host|concierge|chat|coach-ai|care-assistant/.test(s))
    return 'chat';
  if (/scribe|claims|billing|pay|quote|estimate|invoice|proposal|note|ledger/.test(s))
    return 'document';
  if (/analytics|insight|progress|demand|report|revenue|retention|forecast|performance/.test(s))
    return 'chart';
  if (/app|member|coach|guest|stay|mobile|portal|showcase/.test(s)) return 'phone';
  if (
    /schedul|calendar|booking|appointment|clinic|planner|class|lesson|route|dispatch|roster|league|court/.test(
      s,
    )
  )
    return 'calendar';
  return kind === 'ai_native' ? 'chat' : 'list';
}

/** Small stable number from the product name, so every product gets its own variation. */
function seed(slug: string) {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) h = Math.imul(h ^ slug.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const INK = '#14213d';
const LINE = '#e3e9f2';

/**
 * A drawn app screen for a product card: a window with a toolbar and content that suits the
 * product (calendar, chart, chat, document, phone or list), tinted to the product's industry.
 * Pure SVG with no images to download. Decorative: the product name sits beside it as text.
 * The details are illustrative placeholders, not customer data.
 */
export function ProductPreview({
  slug,
  industry,
  kind,
}: {
  slug: string;
  industry: Industry['icon'];
  kind: 'saas' | 'ai_native';
}) {
  const [c, d] = INDUSTRY_COLORS[industry];
  const r = seed(slug);
  const template = templateFor(slug, kind);
  const uid = `pp-${slug}`;

  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 240 150"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c} stopOpacity="0.28" />
          <stop offset="1" stopColor={d} stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id={`${uid}-hd`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={c} />
          <stop offset="1" stopColor={d} />
        </linearGradient>
      </defs>
      <rect width="240" height="150" fill={`url(#${uid}-bg)`} />
      <circle cx={200 - r() * 30} cy={20 + r() * 20} r={46} fill={c} opacity="0.12" />

      {template === 'phone' ? (
        <g>
          {/* Phone */}
          <rect
            x="82"
            y="14"
            width="76"
            height="150"
            rx="14"
            fill="#fff"
            stroke={LINE}
            strokeWidth="1.5"
          />
          <rect x="82" y="14" width="76" height="34" rx="14" fill={`url(#${uid}-hd)`} />
          <rect x="82" y="34" width="76" height="14" fill={`url(#${uid}-hd)`} />
          <rect x="94" y="24" width="30" height="5" rx="2.5" fill="#fff" opacity="0.9" />
          <rect x="94" y="33" width="20" height="4" rx="2" fill="#fff" opacity="0.6" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${58 + i * 28})`}>
              <rect x="92" y="0" width="56" height="22" rx="6" fill="#f4f7fb" />
              <circle cx="103" cy="11" r="5" fill={c} opacity={0.9 - i * 0.2} />
              <rect x="112" y="6" width={26 + r() * 6} height="4" rx="2" fill={INK} opacity="0.7" />
              <rect x="112" y="13" width="18" height="3" rx="1.5" fill={INK} opacity="0.25" />
            </g>
          ))}
          {/* Floating chips either side */}
          <rect x="18" y="52" width="58" height="22" rx="11" fill="#fff" />
          <circle cx="30" cy="63" r="5" fill={c} />
          <rect x="40" y="59" width="28" height="4" rx="2" fill={INK} opacity="0.6" />
          <rect x="40" y="66" width="18" height="3" rx="1.5" fill={INK} opacity="0.25" />
          <rect x="166" y="92" width="56" height="22" rx="11" fill="#fff" />
          <circle cx="178" cy="103" r="5" fill={d} />
          <rect x="188" y="99" width="26" height="4" rx="2" fill={INK} opacity="0.6" />
          <rect x="188" y="106" width="16" height="3" rx="1.5" fill={INK} opacity="0.25" />
        </g>
      ) : (
        <g>
          {/* Window */}
          <rect
            x="20"
            y="18"
            width="200"
            height="140"
            rx="12"
            fill="#fff"
            stroke={LINE}
            strokeWidth="1.5"
          />
          <rect x="20" y="18" width="200" height="22" rx="12" fill="#f4f7fb" />
          <rect x="20" y="30" width="200" height="10" fill="#f4f7fb" />
          <circle cx="32" cy="29" r="2.6" fill="#f87171" />
          <circle cx="40" cy="29" r="2.6" fill="#fbbf24" />
          <circle cx="48" cy="29" r="2.6" fill="#34d399" />
          <rect x="150" y="26" width="58" height="6" rx="3" fill="#e3e9f2" />

          {template === 'calendar' && (
            <g>
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <rect
                    x={34 + i * 36}
                    y="48"
                    width="22"
                    height="4"
                    rx="2"
                    fill={INK}
                    opacity="0.35"
                  />
                  <line x1={30 + i * 36} y1="58" x2={30 + i * 36} y2="150" stroke={LINE} />
                </g>
              ))}
              {[66, 90, 114].map((y) => (
                <line key={y} x1="30" y1={y} x2="210" y2={y} stroke={LINE} />
              ))}
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const col = Math.floor(r() * 5);
                const row = Math.floor(r() * 3);
                const h = 16 + Math.floor(r() * 2) * 14;
                return (
                  <g key={i}>
                    <rect
                      x={32 + col * 36}
                      y={60 + row * 24}
                      width="32"
                      height={h}
                      rx="5"
                      fill={i % 2 ? d : c}
                      opacity={0.92 - (i % 3) * 0.14}
                    />
                    <rect
                      x={36 + col * 36}
                      y={65 + row * 24}
                      width="16"
                      height="3"
                      rx="1.5"
                      fill="#fff"
                      opacity="0.9"
                    />
                  </g>
                );
              })}
            </g>
          )}

          {template === 'chart' && (
            <g>
              <rect x="34" y="48" width="52" height="26" rx="7" fill="#f4f7fb" />
              <rect x="40" y="54" width="22" height="5" rx="2.5" fill={INK} opacity="0.7" />
              <rect x="40" y="63" width="34" height="3" rx="1.5" fill={INK} opacity="0.25" />
              <rect x="92" y="48" width="52" height="26" rx="7" fill="#f4f7fb" />
              <rect x="98" y="54" width="22" height="5" rx="2.5" fill={c} />
              <rect x="98" y="63" width="34" height="3" rx="1.5" fill={INK} opacity="0.25" />
              {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                const h = 22 + r() * 40 + i * 3;
                return (
                  <rect
                    key={i}
                    x={36 + i * 26}
                    y={150 - h}
                    width="16"
                    height={h}
                    rx="4"
                    fill={i === 6 ? d : c}
                    opacity={i === 6 ? 1 : 0.35 + i * 0.07}
                  />
                );
              })}
              <polyline
                points={[0, 1, 2, 3, 4, 5, 6]
                  .map((i) => `${44 + i * 26},${112 - i * 6 - r() * 10}`)
                  .join(' ')}
                fill="none"
                stroke={d}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          )}

          {template === 'chat' && (
            <g>
              <rect x="34" y="48" width="104" height="22" rx="9" fill="#f4f7fb" />
              <rect x="42" y="55" width="84" height="4" rx="2" fill={INK} opacity="0.55" />
              <rect x="42" y="62" width="52" height="3" rx="1.5" fill={INK} opacity="0.25" />
              <rect x="86" y="76" width="124" height="22" rx="9" fill={`url(#${uid}-hd)`} />
              <rect x="94" y="83" width="100" height="4" rx="2" fill="#fff" opacity="0.95" />
              <rect x="94" y="90" width="64" height="3" rx="1.5" fill="#fff" opacity="0.6" />
              <rect x="34" y="104" width="86" height="18" rx="9" fill="#f4f7fb" />
              <rect x="42" y="111" width="64" height="4" rx="2" fill={INK} opacity="0.45" />
              {/* Voice bar */}
              <rect x="34" y="130" width="176" height="20" rx="10" fill="#fff" stroke={LINE} />
              <circle cx="46" cy="140" r="6" fill={d} />
              {Array.from({ length: 16 }).map((_, i) => {
                const h = 3 + r() * 11;
                return (
                  <rect
                    key={i}
                    x={62 + i * 9}
                    y={140 - h / 2}
                    width="3.4"
                    height={h}
                    rx="1.7"
                    fill={c}
                  />
                );
              })}
            </g>
          )}

          {template === 'document' && (
            <g>
              <rect x="34" y="48" width="104" height="104" rx="8" fill="#fff" stroke={LINE} />
              <rect x="44" y="58" width="44" height="6" rx="3" fill={INK} opacity="0.7" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect
                  key={i}
                  x="44"
                  y={72 + i * 12}
                  width={[84, 76, 84, 58, 80, 44][i]}
                  height="4"
                  rx="2"
                  fill={i === 2 || i === 3 ? c : INK}
                  opacity={i === 2 || i === 3 ? 0.55 : 0.2}
                />
              ))}
              <rect x="148" y="48" width="62" height="58" rx="9" fill={`url(#${uid}-hd)`} />
              <path
                d="M163 74l7 7 14-15"
                stroke="#fff"
                strokeWidth="3.4"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="156" y="90" width="38" height="4" rx="2" fill="#fff" opacity="0.9" />
              <rect x="148" y="112" width="62" height="40" rx="9" fill="#f4f7fb" />
              <rect x="156" y="121" width="34" height="4" rx="2" fill={INK} opacity="0.5" />
              <rect x="156" y="130" width="46" height="3" rx="1.5" fill={INK} opacity="0.22" />
              <rect x="156" y="138" width="26" height="3" rx="1.5" fill={INK} opacity="0.22" />
            </g>
          )}

          {template === 'list' && (
            <g>
              {[0, 1, 2, 3].map((i) => (
                <g key={i} transform={`translate(0 ${i * 26})`}>
                  <rect
                    x="32"
                    y="48"
                    width="176"
                    height="22"
                    rx="8"
                    fill={i === 0 ? '#eef4ff' : '#f4f7fb'}
                  />
                  <circle cx="45" cy="59" r="6" fill={i % 2 ? d : c} opacity={0.95 - i * 0.12} />
                  <rect
                    x="57"
                    y="53"
                    width={44 + r() * 28}
                    height="4.5"
                    rx="2.2"
                    fill={INK}
                    opacity="0.65"
                  />
                  <rect x="57" y="61" width="30" height="3" rx="1.5" fill={INK} opacity="0.22" />
                  <rect
                    x="170"
                    y="54"
                    width="30"
                    height="10"
                    rx="5"
                    fill={i === 0 ? d : c}
                    opacity={i === 0 ? 1 : 0.35}
                  />
                </g>
              ))}
            </g>
          )}
        </g>
      )}

      {kind === 'ai_native' && (
        <g transform="translate(206 14)">
          <circle r="11" fill="#fff" />
          <path d="M0-6l1.9 4.1L6 0l-4.1 1.9L0 6l-1.9-4.1L-6 0l4.1-1.9z" fill="#d97706" />
        </g>
      )}
    </svg>
  );
}
