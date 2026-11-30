/**
 * Reusable SVG definitions for the harbour drawing:
 * sky and sea gradients, the clip that hides the crane cables above the boom,
 * and the two icons drawn many times (small container ship and car).
 */
export default function SceneDefs() {
  return (
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--sky1)' }} />
        <stop offset="1" style={{ stopColor: 'var(--sky2)' }} />
      </linearGradient>
      <linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--sea1)' }} />
        <stop offset="1" style={{ stopColor: 'var(--sea2)' }} />
      </linearGradient>

      <clipPath id="cb">
        <rect x="0" y="171" width="1200" height="429" />
      </clipPath>

      <symbol id="boat" viewBox="0 0 40 18">
        <path d="M1 10h38l-6 7H7z" fill="#1e3a5f" />
        <path d="M5 13.5h30" stroke="#c62828" strokeWidth="2" />
        <rect x="7" y="5" width="6" height="5" fill="#0c9fc1" />
        <rect x="13" y="5" width="6" height="5" fill="#e0901a" />
        <rect x="19" y="5" width="6" height="5" fill="#1b8a4e" />
        <rect x="27" y="1" width="8" height="9" fill="#fff" />
        <rect x="28.5" y="3" width="5" height="2" fill="#0a7284" />
      </symbol>

      <symbol id="car" viewBox="0 0 24 12">
        <path d="M1 7.5l3.5-4.5h11l4.5 4.5h3v3H1z" fill="currentColor" />
        <path d="M6 4h4.5v3.5H4.3zM11.5 4h3.8l2.6 3.5h-6.4z" fill="#dff1f7" />
        <circle cx="6.5" cy="10.5" r="1.9" fill="#14243a" />
        <circle cx="18" cy="10.5" r="1.9" fill="#14243a" />
      </symbol>
    </defs>
  );
}
