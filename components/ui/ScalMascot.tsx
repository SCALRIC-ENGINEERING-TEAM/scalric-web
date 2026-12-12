import { useId } from 'react';

/** Friendly calendar character with question marks. Pure SVG and decorative. */
export function ScalMascot({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 260 150"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="scal-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b82f6" />
          <stop offset="1" stopColor="#1155d9" />
        </linearGradient>
      </defs>
      <text
        x="40"
        y="62"
        fontSize="46"
        fontWeight="800"
        fill="#14213d"
        transform="rotate(-12 40 62)"
      >
        ?
      </text>
      <text
        x="196"
        y="80"
        fontSize="38"
        fontWeight="800"
        fill="#3f8cff"
        transform="rotate(14 196 80)"
      >
        ?
      </text>
      <ellipse cx="130" cy="140" rx="46" ry="6" fill="#14213d" opacity="0.1" />
      <rect x="86" y="22" width="88" height="106" rx="20" fill="url(#scal-body)" />
      <rect x="86" y="22" width="88" height="26" rx="20" fill="#0c3fa8" />
      <rect x="86" y="34" width="88" height="14" fill="#0c3fa8" />
      <rect x="107" y="12" width="9" height="20" rx="4.5" fill="#fff" />
      <rect x="144" y="12" width="9" height="20" rx="4.5" fill="#fff" />
      <ellipse cx="130" cy="98" rx="30" ry="24" fill="#dbe8ff" />
      <circle cx="113" cy="66" r="12" fill="#fff" />
      <circle cx="147" cy="66" r="12" fill="#fff" />
      <circle cx="116" cy="68" r="5.5" fill="#14213d" />
      <circle cx="150" cy="68" r="5.5" fill="#14213d" />
      <circle cx="118" cy="66" r="1.8" fill="#fff" />
      <circle cx="152" cy="66" r="1.8" fill="#fff" />
      <path d="M121 84c5 5 13 5 18 0" stroke="#14213d" strokeWidth="3" strokeLinecap="round" />
      <circle cx="82" cy="96" r="9" fill="#dbe8ff" />
      <circle cx="178" cy="90" r="9" fill="#dbe8ff" />
      <circle cx="112" cy="130" r="8" fill="#dbe8ff" />
      <circle cx="148" cy="130" r="8" fill="#dbe8ff" />
    </svg>
  );
}

/** The same character on the help desk: headset on, waving hello. Pure SVG and decorative. */
export function ScalHelper({ className }: { className?: string }) {
  const gradient = useId();
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 174 182"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4d8af7" />
          <stop offset="1" stopColor="#1155d9" />
        </linearGradient>
      </defs>
      <ellipse cx="85" cy="172" rx="52" ry="7" fill="#14213d" opacity="0.12" />
      <circle cx="66" cy="159" r="10" fill="#6f9ef5" />
      <circle cx="104" cy="159" r="10" fill="#6f9ef5" />
      <g className="helper-arm">
        <path
          d="M126 122c20-2 28-14 29-32"
          stroke="#6f9ef5"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <circle cx="155" cy="86" r="12" fill="#6f9ef5" />
      </g>
      <rect x="38" y="40" width="94" height="116" rx="26" fill={`url(#${gradient})`} />
      <path d="M38 66c0-14 12-26 26-26h42c14 0 26 12 26 26v1H38z" fill="#0c3fa8" />
      <path d="M34 88C34 6 136 6 136 88" stroke="#14213d" strokeWidth="7" />
      <rect x="25" y="74" width="19" height="36" rx="9.5" fill="#14213d" />
      <rect x="126" y="74" width="19" height="36" rx="9.5" fill="#14213d" />
      <path d="M34 106c1 20 14 26 29 18" stroke="#14213d" strokeWidth="4" strokeLinecap="round" />
      <circle cx="66" cy="121" r="6.5" fill="#8fbcff" />
      <g className="helper-eyes">
        <circle cx="68" cy="86" r="12.5" fill="#fff" />
        <circle cx="102" cy="86" r="12.5" fill="#fff" />
        <circle cx="70" cy="88" r="6" fill="#14213d" />
        <circle cx="104" cy="88" r="6" fill="#14213d" />
        <circle cx="72.5" cy="85.5" r="2" fill="#fff" />
        <circle cx="106.5" cy="85.5" r="2" fill="#fff" />
      </g>
      <path d="M74 106c2 17 20 17 22 0z" fill="#14213d" />
      <ellipse cx="85" cy="139" rx="26" ry="12" fill="#dbe8ff" />
      <circle cx="32" cy="132" r="11" fill="#6f9ef5" />
    </svg>
  );
}
