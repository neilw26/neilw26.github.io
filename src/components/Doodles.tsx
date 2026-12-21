// Hand-drawn SVG accents. Strokes use currentColor so they follow the theme.

export const Underline = ({ className = "" }: { className?: string }) => (
  <svg
    className={`doodle-underline ${className}`}
    viewBox="0 0 300 24"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M4 16 C 60 6, 120 20, 170 11 S 260 6, 296 13"
      pathLength={1}
    />
    <path
      d="M30 20 C 90 13, 160 22, 230 15"
      pathLength={1}
      className="second"
    />
  </svg>
);

export const Arrow = ({ className = "" }: { className?: string }) => (
  <svg
    className={`doodle-arrow ${className}`}
    viewBox="0 0 120 70"
    aria-hidden="true"
  >
    <path d="M6 10 C 30 60, 70 62, 104 40" pathLength={1} />
    <path d="M90 30 L 106 39 L 94 54" pathLength={1} />
  </svg>
);

export const Star = ({ className = "" }: { className?: string }) => (
  <svg className={`doodle-star ${className}`} viewBox="0 0 40 40" aria-hidden="true">
    <path d="M20 4 L 21 18 L 35 20 L 21 22 L 20 36 L 19 22 L 5 20 L 19 18 Z" />
  </svg>
);

export const Squiggle = ({ className = "" }: { className?: string }) => (
  <svg
    className={`doodle-squiggle ${className}`}
    viewBox="0 0 200 16"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path d="M2 8 Q 12 0, 22 8 T 42 8 T 62 8 T 82 8 T 102 8 T 122 8 T 142 8 T 162 8 T 182 8 T 198 8" />
  </svg>
);
