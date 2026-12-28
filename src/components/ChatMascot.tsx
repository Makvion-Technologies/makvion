/** Friendly geometric chatbot mascot. The mitten hand waves continuously (disabled for prefers-reduced-motion). */
export function ChatMascot({ className = "h-7 w-7", animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <g className={animated ? "mk-bot-body" : undefined}>
        <path d="M29 9.5V5.5" stroke="#0f2925" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="29" cy="4.2" r="2.6" fill="#0f2925" />
        <circle cx="7.2" cy="29" r="3.2" fill="#0f2925" />
        <circle cx="49.2" cy="29" r="3.2" fill="#0f2925" />
        <rect x="10" y="11" width="37" height="33" rx="13.5" fill="#0f2925" />
        <rect x="14.8" y="16.8" width="27.5" height="21.2" rx="9.5" fill="#faf8f3" />
        <g className={animated ? "mk-bot-eyes" : undefined}>
          <ellipse cx="23.2" cy="26.6" rx="2.6" ry="3" fill="#0f2925" />
          <ellipse cx="34.2" cy="26.6" rx="2.6" ry="3" fill="#0f2925" />
          <circle cx="24" cy="25.5" r="0.85" fill="#faf8f3" />
          <circle cx="35" cy="25.5" r="0.85" fill="#faf8f3" />
        </g>
        <path d="M24.4 32.8c1.5 2 7.4 2 8.9 0" stroke="#0f2925" strokeWidth="2" strokeLinecap="round" />
        <rect x="21.5" y="45.5" width="15" height="7.5" rx="3.8" fill="#0f2925" />
        <ellipse cx="12.2" cy="49" rx="4.8" ry="3.9" fill="#0f2925" transform="rotate(-18 12.2 49)" />
      </g>
      <g className={animated ? "mk-bot-hand" : undefined}>
        <path d="M40.5 52.5c3.4 0.2 6.4-1.2 8.2-3.6" stroke="#0f2925" strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="52.6" cy="46.2" rx="4.6" ry="5.6" fill="#0f2925" transform="rotate(32 52.6 46.2)" />
      </g>
    </svg>
  );
}
