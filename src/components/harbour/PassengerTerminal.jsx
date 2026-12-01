import { useLanguage } from '../../i18n/LanguageContext';

const WINDOW_COUNT = 6;

/**
 * The passenger terminal. In a month with passengers it is "lit": the windows
 * glow and travellers appear. Otherwise a red "Closed" sign hangs on the door.
 * (Showing/hiding is done by the `.lit` CSS rules.)
 *
 * - showsPassengers: false for a port without passenger figures; the terminal
 *   is then drawn as a plain building, with no sign and no travellers.
 * - hasPassengers:   the chosen month had passengers.
 */
export default function PassengerTerminal({ showsPassengers, hasPassengers }) {
  const { t } = useLanguage();

  return (
    <g id="term" className={hasPassengers ? 'lit' : undefined}>
      <rect x="1030" y="372" width="150" height="64" rx="4" fill="var(--tb)" stroke="var(--quay2)" strokeWidth="2" />
      <path d="M1020 375Q1105 336 1190 375Z" fill="var(--accent)" />

      <g id="tw">
        {Array.from({ length: WINDOW_COUNT }, (_, i) => (
          <rect key={i} x={1040 + i * 22} y="384" width="16" height="18" rx="2" />
        ))}
      </g>

      <rect x="1096" y="410" width="18" height="26" fill="var(--navy)" />

      {/* Travellers and the "Closed" sign: only for ports with passenger figures */}
      {showsPassengers && (
        <>
          <g id="ppl" fill="var(--navy)">
            <circle cx="1080" cy="418" r="3" />
            <rect x="1077" y="422" width="6" height="12" rx="2" />
            <circle cx="1126" cy="418" r="3" />
            <rect x="1123" y="422" width="6" height="12" rx="2" />
            <rect x="1132" y="426" width="7" height="8" rx="1" fill="#e0901a" />
          </g>

          <g id="closed">
            <rect x="1070" y="413" width="70" height="14" rx="3" fill="#c62828" />
            <text x="1105" y="424" fill="#fff" fontSize="10" fontWeight="700" textAnchor="middle">
              {t.terminalClosed}
            </text>
          </g>
        </>
      )}

      <text className="lb" x="1105" y="455">
        {t.labelTerminal}
      </text>
    </g>
  );
}
