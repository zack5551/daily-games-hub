export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--brand)" />
        <path d="M16 6c3.8 5 7 8.9 7 12.8a7 7 0 0 1-14 0C9 14.9 12.2 11 16 6z" fill="var(--bg)" />
      </svg>
      <span className="logo-word">DailyDrop</span>
    </span>
  );
}
