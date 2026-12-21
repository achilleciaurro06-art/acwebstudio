export const Arrow = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M1 8h13M9 3l5 5-5 5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export const ArrowUpRight = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 12 12 4M5 4h7v7" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export const ArrowLeft = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" width="14" height="14">
    <path d="M15 8H2M7 3 2 8l5 5" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

/** Studio mark: a single glass block, the same object that floats in the void. */
export const Mark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M16 2.5 28 9.3v13.4L16 29.5 4 22.7V9.3Z" fill="#0B1220" />
    <path d="M16 2.5 28 9.3 16 16 4 9.3Z" fill="#B9D9FF" opacity=".9" />
    <path d="M4 9.3 16 16v13.5L4 22.7Z" fill="#397BFF" opacity=".85" />
    <path d="M28 9.3 16 16v13.5l12-6.8Z" fill="#6A4BFF" opacity=".75" />
    <path d="M16 2.5 28 9.3v13.4L16 29.5 4 22.7V9.3Z" fill="none" stroke="rgba(238,243,250,.55)" strokeWidth=".8" />
  </svg>
);
