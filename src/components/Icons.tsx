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

/** AC monogram (from the logo artwork). Light version on dark pages, dark on the light theme. */
export const Mark = ({ className }: { className?: string }) => (
  <span className={className} aria-hidden="true">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="mark-light" src="/brand/logo-light.png" alt="" width={661} height={365} />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img className="mark-dark" src="/brand/logo-dark.png" alt="" width={661} height={365} />
  </span>
);
