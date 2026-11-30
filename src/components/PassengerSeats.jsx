import { useEffect, useRef, useState } from 'react';
import { MONTH_COUNT, YEARS, getValue } from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

/**
 * "784 passengers. Then, silence.": a waiting room with one seat per month.
 * Seats glow in the months the passenger terminal had anyone. Clicking a
 * seat reads out that month below the grid.
 */
export default function PassengerSeats() {
  const { t, lang, fill, monthName } = useLanguage();
  const [pickedMonth, setPickedMonth] = useState(null);
  const seatsRef = useRef(null);
  const revealed = useRevealOnScroll(seatsRef);

  // Changing language clears the selection and shows the opening prompt again.
  useEffect(() => setPickedMonth(null), [lang]);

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
          <div className={revealed ? 'seats go' : 'seats'} id="seats" ref={seatsRef}>
            {YEARS.map((year, yearPosition) => (
              <div key={year} className="srow">
                <span className="sy">{year}</span>
                {Array.from({ length: 12 }, (_, month) => {
                  const index = yearPosition * 12 + month;
                  // Keyed by language too, so the seats fade in again when the language changes.
                  const key = `${lang}-${index}`;

                  // Months after the end of the series are empty placeholders.
                  if (index >= MONTH_COUNT) return <span key={key} className="seat off" aria-hidden="true" />;

                  const passengers = getValue('passengers', index);
                  const className = ['seat', passengers && 'lit', index === pickedMonth && 'pk'].filter(Boolean).join(' ');
                  return (
                    <button
                      key={key}
                      className={className}
                      type="button"
                      style={{ '--d': index }}
                      aria-label={`${monthName(index)}: ${passengers}`}
                      onClick={() => setPickedMonth(index)}
                    >
                      {passengers ? passengers : ''}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
          <p className="sread" id="sread" aria-live="polite">
            {readout}
          </p>
        </div>
      </div>
    </section>
  );
}
