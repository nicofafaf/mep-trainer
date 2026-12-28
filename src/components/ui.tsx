const base = {
  className: 'icon',
  fill: 'none',
  'aria-hidden': true,
  focusable: false,
} as const;

export function ArrowRight() {
  return (
    <svg {...base} width="20" height="20" viewBox="0 0 20 20">
      <path
        d="M3 10h13M11 5l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckMark({ size = 28 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 28 28">
      <path
        d="M5 14.5l5.5 5.5L23 8.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CrossMark({ size = 24 }: { size?: number }) {
  return (
    <svg {...base} width={size} height={size} viewBox="0 0 24 24">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChevronUp() {
  return (
    <svg {...base} width="20" height="20" viewBox="0 0 20 20">
      <path
        d="M5 12.5l5-5 5 5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChevronDown() {
  return (
    <svg {...base} width="20" height="20" viewBox="0 0 20 20">
      <path
        d="M5 7.5l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
