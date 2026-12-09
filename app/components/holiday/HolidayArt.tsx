/** Burgundy velvet bow. */
export function VelvetBow({ className, bright = false }: { className?: string; bright?: boolean }) {
  const id = bright ? "hol-bow-bright" : "hol-bow";
  const [c1, c2, c3] = bright ? ["#b04560", "#8f2f48", "#6a2034"] : ["#7a2a3e", "#5a1a2b", "#3a0f1b"];
  const edge = bright ? { stroke: "#e6d3ae", strokeWidth: 1.5, strokeLinejoin: "round" as const } : {}; // one bow per page; a fixed id avoids SSR id mismatches
  return (
    <svg viewBox="0 0 140 110" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.55" stopColor={c2} />
          <stop offset="1" stopColor={c3} />
        </linearGradient>
      </defs>
      {/* evergreen sprigs */}
      <g stroke="#2f4a3a" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M70 62 C40 80 22 92 8 100" />
        <path d="M70 62 C100 80 118 92 132 100" />
        <path d="M70 62 C60 82 58 96 60 106" />
      </g>
      <g stroke="#496b56" strokeWidth="2" strokeLinecap="round">
        <path d="M44 78l-6-9M32 86l-7-8M20 94l-6-8M96 78l6-9M108 86l7-8M120 94l6-8M62 86l-8-4M62 98l-8-3" />
      </g>
      {/* tails */}
      <path d="M62 54 L40 100 L54 92 L62 104 L70 60Z" fill={`url(#${id}v)`} {...edge} />
      <path d="M78 54 L100 100 L86 92 L78 104 L70 60Z" fill={bright ? "#7a2840" : "#4a1424"} {...edge} />
      {/* loops */}
      <path d="M68 46 C48 10 8 8 8 34 C8 56 40 60 68 50Z" fill={`url(#${id}v)`} {...edge} />
      <path d="M72 46 C92 10 132 8 132 34 C132 56 100 60 72 50Z" fill={`url(#${id}v)`} {...edge} />
      <path d="M62 44 C44 24 22 22 20 34" stroke="#9a4558" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M78 44 C96 24 118 22 120 34" stroke="#9a4558" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* knot */}
      <rect x="58" y="38" width="24" height="22" rx="7" fill={bright ? "#7a2840" : "#4a1424"} {...edge} />
      <path d="M62 42 C68 40 74 40 78 42" stroke="#9a4558" strokeOpacity="0.55" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Small evergreen sprig. */
export function PineSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 30" className={className} aria-hidden>
      <path d="M4 15 H86" stroke="#2f4a3a" strokeWidth="2.5" strokeLinecap="round" />
      <g stroke="#496b56" strokeWidth="2" strokeLinecap="round">
        <path d="M14 15l-5-8M14 15l-5 8M26 15l-5-9M26 15l-5 9M38 15l-5-10M38 15l-5 10M50 15l5-10M50 15l5 10M62 15l5-9M62 15l5 9M74 15l5-8M74 15l5 8" />
      </g>
    </svg>
  );
}

/** Santa in a sleigh pulled by a reindeer, in the muted holiday palette. */
export function SantaSleigh({ className }: { className?: string }) {
  const line = "#e6d3ae";
  return (
    <svg viewBox="0 0 300 120" className={className} aria-hidden>
      {/* sparkles */}
      <g fill={line} opacity="0.85" className="hol-twinkle">
        <path d="M14 34l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z" />
        <path d="M44 12l1.2 3.4 3.4 1.2-3.4 1.2-1.2 3.4-1.2-3.4-3.4-1.2 3.4-1.2z" />
        <path d="M270 20l1.4 4 4 1.4-4 1.4-1.4 4-1.4-4-4-1.4 4-1.4z" />
        <circle cx="8" cy="66" r="1.6" /><circle cx="28" cy="78" r="1.4" /><circle cx="286" cy="52" r="1.5" />
      </g>

      {/* sack of gifts */}
      <path d="M46 78 C34 54 62 44 78 54 C86 62 82 72 80 80Z" fill="#2f4a3a" stroke={line} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M54 52 l8 7 8 -7" stroke={line} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="60" y="40" width="12" height="12" rx="1.5" fill="#a8405a" stroke={line} strokeWidth="1.2" />
      <path d="M66 40v12M60 46h12" stroke={line} strokeWidth="1.2" />

      {/* Santa: coat */}
      <path d="M82 84 C80 62 86 52 98 50 C110 52 118 62 116 84Z" fill="#b3445f" stroke={line} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M98 52 V84" stroke="#f4ead6" strokeWidth="3" />
      <rect x="82" y="70" width="34" height="5" fill="#2a1317" />
      <rect x="94" y="69" width="8" height="7" rx="1" fill="#e6d3ae" />
      {/* waving arm + mitten */}
      <path d="M112 58 C122 56 128 48 130 38" stroke="#b3445f" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M112 58 C122 56 128 48 130 38" stroke={line} strokeWidth="1" strokeLinecap="round" fill="none" opacity="0.6" />
      <circle cx="131" cy="34" r="5.5" fill="#f4ead6" stroke={line} strokeWidth="1.2" />
      {/* head */}
      <circle cx="98" cy="38" r="11" fill="#f1cdb0" />
      <circle cx="92" cy="40" r="2.4" fill="#e59a94" opacity="0.7" /><circle cx="104" cy="40" r="2.4" fill="#e59a94" opacity="0.7" />
      <circle cx="94" cy="36" r="1.2" fill="#2a1317" /><circle cx="102" cy="36" r="1.2" fill="#2a1317" />
      {/* beard + moustache */}
      <path d="M87 40 C86 56 110 56 109 40 C106 46 90 46 87 40Z" fill="#f7efe0" stroke={line} strokeWidth="1" strokeLinejoin="round" />
      <path d="M92 41 C95 38 101 38 104 41 C101 44 95 44 92 41Z" fill="#f7efe0" stroke={line} strokeWidth="0.8" />
      {/* hat */}
      <path d="M87 33 C86 16 100 10 110 18 C116 22 122 28 124 34 C116 28 112 26 106 28 C100 26 92 28 87 33Z" fill="#b3445f" stroke={line} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="85" y="28" width="26" height="7" rx="3.5" fill="#f4ead6" stroke={line} strokeWidth="1" />
      <circle cx="125" cy="35" r="4.5" fill="#f4ead6" stroke={line} strokeWidth="1" />

      {/* sleigh */}
      <path d="M52 90 L62 76 H138 C148 76 156 84 164 92 L154 98 H58Z" fill="#8f2f48" stroke={line} strokeWidth="2" strokeLinejoin="round" />
      <path d="M68 84 H146" stroke={line} strokeWidth="1.4" opacity="0.85" />
      <path d="M62 76 C50 74 44 64 54 60" stroke={line} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M40 106 H162 C186 106 192 90 178 86" stroke={line} strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M70 98 V106 M136 98 V106" stroke={line} strokeWidth="2.6" strokeLinecap="round" />

      {/* harness */}
      <path d="M170 90 C186 86 196 84 206 86" stroke={line} strokeWidth="1.6" fill="none" strokeLinecap="round" />

      {/* reindeer */}
      <g stroke={line} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M206 100 L196 112 M214 102 L212 114 M236 100 L246 108 M244 98 L256 102" fill="none" strokeWidth="3.4" stroke="#7a5a48" />
        <path d="M206 100 L196 112 M214 102 L212 114 M236 100 L246 108 M244 98 L256 102" fill="none" strokeWidth="0.8" />
        <ellipse cx="226" cy="88" rx="24" ry="12" fill="#8a6a52" />
        <path d="M244 82 C250 72 252 64 258 58 L270 62 C268 70 262 76 256 86Z" fill="#8a6a52" />
        <path d="M256 58 C260 50 272 52 276 58 C278 64 272 68 266 66Z" fill="#8a6a52" />
        <path d="M203 84 C198 82 196 78 198 74" fill="none" />
        <circle cx="277" cy="60" r="3" fill="#a8405a" stroke="none" />
        <circle cx="268" cy="57" r="1" fill="#2a1317" stroke="none" />
        {/* antlers */}
        <path d="M262 53 C260 42 264 36 270 32 M264 44 L258 40 M266 38 L274 38 M270 32 L268 24 M270 32 L277 28" fill="none" strokeWidth="1.8" />
        <path d="M258 54 C252 46 252 40 246 36 M252 44 L246 46" fill="none" strokeWidth="1.8" />
      </g>
    </svg>
  );
}
