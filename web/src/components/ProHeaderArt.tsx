// Header illustration for the BetaPod Pro offer: a phone whose tester list is
// full and checked off (testing on autopilot), a 14-day calendar and a
// compliance shield, with a rocket heading for launch. Inline SVG, so no extra
// requests and it stays crisp at any size.

const AVATARS = ["#f59e0b", "#10b981", "#ec4899", "#0ea5e9"];

export function ProHeaderArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 448 168"
      className={className}
      role="img"
      aria-label="Illustration: a phone with every tester checked off, a completed 14-day test, a compliance shield and a rocket launching"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="pro-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4338ca" />
          <stop offset="0.6" stopColor="#6d28d9" />
          <stop offset="1" stopColor="#a21caf" />
        </linearGradient>
        <linearGradient id="pro-trail" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fde68a" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="pro-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34d399" />
          <stop offset="1" stopColor="#059669" />
        </linearGradient>
        <filter id="pro-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#1e1b4b" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* backdrop */}
      <rect width="448" height="168" fill="url(#pro-bg)" />
      <circle cx="400" cy="20" r="90" fill="#fff" opacity="0.07" />
      <circle cx="30" cy="160" r="70" fill="#fff" opacity="0.06" />
      {[
        [40, 28, 1.6],
        [120, 18, 1.2],
        [232, 30, 1.4],
        [300, 150, 1.2],
        [420, 120, 1.6],
        [190, 152, 1],
        [356, 74, 1.1],
      ].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#fff" opacity="0.7" />
      ))}

      {/* phone */}
      <g filter="url(#pro-shadow)" transform="rotate(-6 150 110)">
        <rect x="96" y="26" width="112" height="168" rx="18" fill="#1e1b4b" />
        <rect x="102" y="32" width="100" height="156" rx="13" fill="#fff" />
        <rect x="136" y="37" width="32" height="5" rx="2.5" fill="#1e1b4b" />
        {/* screen header */}
        <rect x="110" y="50" width="46" height="6" rx="3" fill="#4338ca" />
        <rect x="174" y="48" width="20" height="10" rx="5" fill="#ede9fe" />
        <text x="184" y="55.5" textAnchor="middle" fontSize="6" fontWeight="700" fill="#6d28d9" fontFamily="ui-sans-serif, system-ui, sans-serif">
          PRO
        </text>
        {/* tester rows, all checked */}
        {AVATARS.map((color, i) => {
          const y = 66 + i * 20;
          return (
            <g key={color}>
              <rect x="108" y={y} width="88" height="16" rx="5" fill="#f8fafc" />
              <circle cx="117" cy={y + 8} r="5" fill={color} />
              <rect x="126" y={y + 4} width={36 - i * 4} height="3.5" rx="1.75" fill="#cbd5e1" />
              <rect x="126" y={y + 9.5} width={24 + i * 3} height="3" rx="1.5" fill="#e2e8f0" />
              <circle cx="187" cy={y + 8} r="5" fill="#10b981" />
              <path d={`M184.6 ${y + 8} l1.7 1.7 l3.1 -3.3`} stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        })}
        {/* progress: complete */}
        <rect x="110" y="150" width="84" height="6" rx="3" fill="#e2e8f0" />
        <rect x="110" y="150" width="84" height="6" rx="3" fill="#10b981" />
        <rect x="110" y="162" width="40" height="4" rx="2" fill="#cbd5e1" />
      </g>

      {/* calendar: 14 days done */}
      <g filter="url(#pro-shadow)" transform="rotate(5 262 66)">
        <rect x="232" y="36" width="60" height="62" rx="10" fill="#fff" />
        <path d="M232 46 a10 10 0 0 1 10 -10 h40 a10 10 0 0 1 10 10 v8 h-60 z" fill="#f43f5e" />
        <rect x="246" y="31" width="4" height="10" rx="2" fill="#1e1b4b" />
        <rect x="274" y="31" width="4" height="10" rx="2" fill="#1e1b4b" />
        <text x="262" y="83" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1e1b4b" fontFamily="ui-sans-serif, system-ui, sans-serif">
          14
        </text>
        <text x="262" y="93" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#64748b" letterSpacing="0.8" fontFamily="ui-sans-serif, system-ui, sans-serif">
          DAYS
        </text>
      </g>

      {/* compliance shield */}
      <g filter="url(#pro-shadow)">
        <path d="M262 108 l26 9 v18 c0 15 -11 25 -26 30 c-15 -5 -26 -15 -26 -30 v-18 z" fill="url(#pro-shield)" />
        <path d="M251 135 l7.5 7.5 l14 -15" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* rocket with trail */}
      <path d="M306 156 Q 336 128 354 90" stroke="url(#pro-trail)" strokeWidth="10" fill="none" strokeLinecap="round" />
      <circle cx="310" cy="152" r="7" fill="#fff" opacity="0.25" />
      <circle cx="322" cy="140" r="5" fill="#fff" opacity="0.3" />
      <g transform="translate(366 74) rotate(35)" filter="url(#pro-shadow)">
        <path d="M0 -30 C 12 -18 13 0 9 16 h-18 C -13 0 -12 -18 0 -30 z" fill="#fff" />
        <circle cx="0" cy="-8" r="5.5" fill="#6d28d9" />
        <circle cx="0" cy="-8" r="3" fill="#c4b5fd" />
        <path d="M-9 4 l-9 14 l9 -2 z" fill="#f43f5e" />
        <path d="M9 4 l9 14 l-9 -2 z" fill="#f43f5e" />
        <path d="M-6 17 Q 0 34 6 17 z" fill="#fbbf24" />
        <path d="M-3 17 Q 0 27 3 17 z" fill="#fff7ed" />
      </g>

      {/* sparkles */}
      {[
        [334, 40, 7],
        [222, 122, 5],
        [424, 98, 5],
      ].map(([x, y, s], i) => (
        <path
          key={i}
          d={`M${x} ${y - s} Q ${x} ${y} ${x + s} ${y} Q ${x} ${y} ${x} ${y + s} Q ${x} ${y} ${x - s} ${y} Q ${x} ${y} ${x} ${y - s} z`}
          fill="#fde68a"
        />
      ))}
    </svg>
  );
}
