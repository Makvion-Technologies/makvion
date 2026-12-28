/** Friendly geometric chatbot mascot. The hand waves and the eyes blink on a slow loop (disabled for prefers-reduced-motion). */
export function ChatMascot({ className = "h-7 w-7", animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <g className={animated ? "mk-bot-body" : undefined}>
        <path d="M30 8v5" stroke="#0f2925" strokeWidth="3" strokeLinecap="round" />
        <circle cx="30" cy="6" r="3.1" fill="#0f2925" />
        <rect x="5" y="24" width="5" height="12" rx="2.5" fill="#0f2925" />
        <rect x="46" y="24" width="5" height="12" rx="2.5" fill="#0f2925" />
        <rect x="9" y="13" width="38" height="33" rx="12" fill="#0f2925" />
        <rect x="14" y="18.5" width="28" height="21" rx="8.5" fill="#faf8f3" />
        <g className={animated ? "mk-bot-eyes" : undefined}>
          <circle cx="23.5" cy="28" r="2.8" fill="#0f2925" />
          <circle cx="32.5" cy="28" r="2.8" fill="#0f2925" />
          <circle cx="24.4" cy="27.1" r="0.9" fill="#faf8f3" />
          <circle cx="33.4" cy="27.1" r="0.9" fill="#faf8f3" />
        </g>
        <path d="M24.5 34.4c1.7 2 7.3 2 9 0" stroke="#0f2925" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M22 48.5h16" stroke="#0f2925" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className={animated ? "mk-bot-hand" : undefined}>
        <path d="M46 50c2.2-3.2 4.2-6.2 5.2-9.4" stroke="#0f2925" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="53.2" cy="36.2" r="4.4" fill="#0f2925" />
        <path d="M50.6 32.2c.2-2.2.4-3.4.2-4.6" stroke="#0f2925" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M53.4 31.6c.5-2.1.8-3.3.7-4.6" stroke="#0f2925" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M56.2 32.6c1.2-1.6 1.8-2.6 2.2-3.8" stroke="#0f2925" strokeWidth="2.1" strokeLinecap="round" />
      </g>
    </svg>
  );
}
