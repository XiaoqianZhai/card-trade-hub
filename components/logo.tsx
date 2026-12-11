export default function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width="30"
      height="30"
      className={`logo-svg ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6d47c" />
          <stop offset="45%" stopColor="#fff3c4" />
          <stop offset="70%" stopColor="#f2c14e" />
          <stop offset="100%" stopColor="#e9ad35" />
        </linearGradient>
      </defs>
      <rect
        x="4"
        y="9"
        width="16"
        height="21"
        rx="3"
        transform="rotate(-10 12 19.5)"
        fill="#1a2347"
        stroke="rgba(163, 172, 203, 0.5)"
        strokeWidth="1.2"
      />
      <rect
        x="8"
        y="5.5"
        width="16"
        height="21"
        rx="3"
        transform="rotate(-2 16 16)"
        fill="#212c58"
        stroke="rgba(163, 172, 203, 0.6)"
        strokeWidth="1.2"
      />
      <g transform="rotate(7 19.5 14.5)">
        <rect
          x="12"
          y="3"
          width="16"
          height="21"
          rx="3"
          fill="#25316a"
          stroke="url(#logo-gold)"
          strokeWidth="1.4"
        />
        <polygon
          points="20,6.8 21.23,10.3 24.95,10.39 22,12.65 23.06,16.21 20,14.08 16.94,16.21 18,12.65 15.05,10.39 18.77,10.3"
          fill="url(#logo-gold)"
        />
      </g>
    </svg>
  );
}
