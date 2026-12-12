interface IconProps {
  className?: string;
}

export function DoodleLogo({ className = 'w-9 h-9' }: IconProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="6" width="34" height="34" rx="8" fill="#2B2723" />
      <rect x="3" y="3" width="34" height="34" rx="8" fill="#FFFDF8" stroke="#2B2723" strokeWidth="2.2" />
      <path d="M7 9c7-1.5 17-1 23 0l-2 7c-7-.8-15 0-21-.8z" fill="#FEF08A" />
      <rect x="11.5" y="11.5" width="17" height="17" rx="3" fill="#FFFDF8" stroke="#2B2723" strokeWidth="1.9" strokeLinejoin="round" />
      <path d="M16 8.5v3M20 8.5v3M24 8.5v3M16 28.5v3M20 28.5v3M24 28.5v3M8.5 16h3M8.5 20h3M8.5 24h3M28.5 16h3M28.5 20h3M28.5 24h3" stroke="#2B2723" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17.5 24.5v-8h4a2.7 2.7 0 0 1 0 5.4h-4" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function DoodlePencil({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.8 3.6a2.1 2.1 0 0 1 3 3L7.6 18.8l-4.1 1.1 1.1-4.1Z" />
      <path d="m14.2 6.2 3.6 3.6" />
      <path d="M5.2 15.8c1 .4 2.6 2 3 3" />
    </svg>
  );
}

export function DoodleSquiggle({ className = 'w-20 h-2.5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2 7c12-5 24 5 36 0s24 5 36 0 24 5 44-1" />
    </svg>
  );
}

export function DoodleTape({ className = 'w-20 h-6' }: IconProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none -rotate-2 border border-dashed border-[var(--border-ink)]/35 shadow-[1px_1px_0px_rgba(0,0,0,0.08)] ${className}`}
      style={{
        backgroundColor: 'var(--tape)',
        clipPath: 'polygon(3% 0%, 97% 4%, 100% 95%, 1% 92%)',
      }}
    />
  );
}

export function DoodleCheck({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 12.8c1.9 1.6 3.5 3.6 4.9 5.3 3-4.7 6.5-8.9 10.4-12.5" />
    </svg>
  );
}

export function DoodleCross({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.2 6.4c3.9 3.7 7.6 7.5 11.4 11.3" />
      <path d="M17.8 6.1c-3.8 3.9-7.6 7.7-11.5 11.6" />
    </svg>
  );
}

export function DoodleSparkle({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z" />
      <path d="M19 16v3M17.5 17.5h3" />
    </svg>
  );
}

export function DoodleLightbulb({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9.5 17.5h5M10 20.5h4" />
      <path d="M8.5 14.5c-1.5-1.2-2.5-3-2.5-5a6 6 0 1 1 12 0c0 2-1 3.8-2.5 5-.7.6-1 1.4-1 2.2h-5c0-.8-.3-1.6-1-2.2Z" />
      <path d="M12 2v1M4.5 5.5l.8.8M19.5 5.5l-.8.8" />
    </svg>
  );
}

export function DoodleRobot({ className = 'w-14 h-14' }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 10v8" />
      <circle cx="32" cy="7.5" r="2.8" />
      <path d="M14 22c0-2.5 2-4 5-4h26c3 0 5 1.5 5 4v20c0 3-2 4.5-5 4.5H19c-3 0-5-1.5-5-4.5V22Z" />
      <circle cx="24" cy="30" r="2.6" />
      <circle cx="40" cy="30" r="2.6" />
      <path d="M23 39c3 2.5 15 2.5 18 0" />
      <path d="M10 29h4M50 29h4" />
      <path d="M22 47v7M42 47v7" />
    </svg>
  );
}
