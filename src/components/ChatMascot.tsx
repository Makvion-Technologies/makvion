/** Friendly geometric chatbot mascot. The mitten hand waves and the eyes blink on a slow loop (disabled for prefers-reduced-motion). */
export function ChatMascot({ className = "h-7 w-7", animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <g className={animated ? "mk-bot-body" : undefined}>
        {/* antenna */}
        <path d="M32 9.5V5.5" stroke="#0f2925" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="32" cy="4.2" r="2.6" fill="#0f2925" />
        {/* symmetric ears */}
        <circle cx="9.5" cy="30" r="3.4" fill="#0f2925" />
        <circle cx="54.5" cy="30" r="3.4" fill="#0f2925" />
        {/* head */}
        <rect x="12" y="11" width="40" height="34" rx="14" fill="#0f2925" />
        {/* face visor */}
        <rect x="17" y="17" width="30" height="22" rx="10" fill="#faf8f3" />
        <g className={animated ? "mk-bot-eyes" : undefined}>
          <ellipse cx="26" cy="27" rx="2.7" ry="3.1" fill="#0f2925" />
          <ellipse cx="38" cy="27" rx="2.7" ry="3.1" fill="#0f2925" />
          <circle cx="26.9" cy="25.8" r="0.9" fill="#faf8f3" />
          <circle cx="38.9" cy="25.8" r="0.9" fill="#faf8f3" />
        </g>
        <path d="M27.2 33.2c1.6 2.1 8 2.1 9.6 0" stroke="#0f2925" strokeWidth="2" strokeLinecap="round" />
        {/* balanced body */}
        <rect x="24" y="46" width="16" height="8" rx="4" fill="#0f2925" />
        {/* resting left mitten, matching the waving hand */}
        <ellipse cx="14.5" cy="49.5" rx="5.2" ry="4.2" fill="#0f2925" transform="rotate(-18 14.5 49.5)" />
      </g>
      {/* waving right mitten: one smooth rounded paddle, no fingers */}
      <g className={animated ? "mk-bot-hand" : undefined}>
        <path d="M44.5 48.5c3.2-1.2 5.6-3.4 6.8-6.2" stroke="#0f2925" strokeWidth="3.4" strokeLinecap="round" />
        <ellipse cx="53.2" cy="38.2" rx="5.4" ry="6.2" fill="#0f2925" transform="rotate(28 53.2 38.2)" />
      </g>
    </svg>
  );
}
