export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bp-logo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6366f1" />
          <stop offset="1" stopColor="#3730a3" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#bp-logo-g)" />
      <path d="M12 52C12 30 30 12 52 12C52 34 34 52 12 52Z" fill="#fff" />
      <circle cx="24.5" cy="39.5" r="5" fill="#4f46e5" />
      <circle cx="32" cy="32" r="5" fill="#4f46e5" />
      <circle cx="39.5" cy="24.5" r="5" fill="#4f46e5" />
    </svg>
  );
}
