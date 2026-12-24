/** Two falling notes meeting two keys. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--accent)" />
      <g fill="var(--on-accent)">
        <rect x="7" y="6" width="4.6" height="12" rx="2.3" />
        <rect x="13.7" y="10" width="4.6" height="8" rx="2.3" opacity="0.6" />
        <rect x="20.4" y="5" width="4.6" height="7" rx="2.3" />
        <rect x="7" y="21" width="18" height="4.6" rx="2.3" />
      </g>
    </svg>
  );
}
