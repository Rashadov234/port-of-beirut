import { useRef, useState } from 'react';
import { MONTH_COUNT, YEARS, getValue, hasMetric, monthIndexOf } from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { classNames } from '../utils/classNames';

/**
 * The passenger seats section (for Beirut: "784 passengers. Then, silence."): a waiting room with one seat per month.
 * Seats glow in the months the passenger terminal had anyone. Clicking a
 * seat reads out that month below the grid.
 * Title, intro and prompt come from the port JSON. Not shown for a port
 * without passenger figures.
 */
export default function PassengerSeats() {
  return hasMetric('passengers') ? <SeatsSection /> : null;
}

function SeatsSection() {
  const { t, fill, monthName } = useLanguage();
  const [pickedMonth, setPickedMonth] = useState(null);
  const seatsRef = useRef(null);
  const revealed = useRevealOnScroll(seatsRef);

  // The sentence under the seats: the opening prompt, or the picked month.
  let readout = t.seatsPrompt;
  if (pickedMonth != null) {
    const passengers = getValue('passengers', pickedMonth);
    readout = passengers
      ? fill('seatFilled', { month: monthName(pickedMonth), count: passengers })
      : fill('seatEmpty', { month: monthName(pickedMonth) });
  }

  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>{t.seatsTitle}</h2>
        <p className="hint">{t.seatsIntro}</p>

        <div className="card">
          {/* 'go' starts the seats' fade-in once they scroll into view */}
          <div className={classNames('seats', revealed && 'go')} ref={seatsRef}>
            {YEARS.map((year) => (
              <div key={year} className="srow">
                <span className="sy">{year}</span>
                {Array.from({ length: 12 }, (_, month) => {
                  const index = monthIndexOf(year, month);

                  // Months after the end of the series are empty placeholders.
                  if (index >= MONTH_COUNT) return <span key={index} className="seat off" aria-hidden="true" />;

                  const passengers = getValue('passengers', index);
                  return (
                    <button
                      key={index}
                      className={classNames('seat', passengers && 'lit', index === pickedMonth && 'pk')}
                      type="button"
                      style={{ '--d': index }} // staggers the fade-in
                      aria-label={`${monthName(index)}: ${passengers}`}
                      onClick={() => setPickedMonth(index)}
                    >
                      {passengers || ''}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="sread" aria-live="polite">
            {readout}
          </p>
        </div>
      </div>
    </section>
  );
}
