/** Small hand-drawn style SVG decorations. */
export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 220 14" fill="none" className={className}>
      <path d="M3 9c14-9 26 6 40-1s26 6 40-1 26 6 40-1 26 6 40-1 26 6 40-1" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={className} fill="currentColor">
      <path d="M20 0c1.6 10.5 9.5 18.4 20 20-10.5 1.6-18.4 9.5-20 20C18.4 29.500 10.500 21.600 0 20 10.500 18.400 18.400 10.500 20 0Z" />
    </svg>
  );
}

export function KiteString({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 160 120" fill="none" className={className}>
      <path d="M4 112C40 112 36 60 78 66s40 44 78-58" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 9" />
    </svg>
  );
}
