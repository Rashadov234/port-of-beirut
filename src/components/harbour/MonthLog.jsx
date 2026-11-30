import { MONTH_COUNT, YEARS, getValue, seriesMax } from '../../data/portData';
import { METRIC_NAMES } from '../../i18n/translations';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatNumber } from '../../utils/format';

/** Bars are never shorter than this (in %), so a tiny month is still visible. */
const MIN_BAR_HEIGHT = 5;

/**
 * The month picker under the harbour: play / previous / next buttons and a
 * strip of small bars (one per month, grouped by year) showing `barMetric`.
 */
export default function MonthLog({ monthIndex, barMetric, isPlaying, onTogglePlay, onStep, onSelectMonth }) {
  const { t, isArabic, fill, pick, monthName } = useLanguage();
  const max = seriesMax(barMetric);

  // Arrow keys move in reading direction, so they are mirrored in Arabic.
  const handleStripKeyDown = (event) => {
    const direction = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!direction) return;
    event.preventDefault();
    onStep(isArabic ? -direction : direction);
  };

  return (
    <div className="card log">
      <div className="logbar">
        <button className="pill solid" id="play" type="button" onClick={onTogglePlay}>
          {isPlaying ? t.pause : t.play}
        </button>
        <button className="pill" id="prev" type="button" aria-label="Previous month" onClick={() => onStep(-1)}>
          {isArabic ? '›' : '‹'}
        </button>
        <button className="pill" id="next" type="button" aria-label="Next month" onClick={() => onStep(1)}>
          {isArabic ? '‹' : '›'}
        </button>
        <span className="what" id="what">
          {fill('barsShow', { metric: pick(METRIC_NAMES[barMetric]) })}
        </span>
      </div>

      <div className="strip" id="strip" tabIndex={0} aria-label="Months" onKeyDown={handleStripKeyDown}>
        {YEARS.map((year, yearPosition) => {
          const firstMonth = yearPosition * 12;
          const monthsInYear = Math.min(12, MONTH_COUNT - firstMonth);
          return (
            <div key={year} className="yr" style={{ flex: `${monthsInYear} 0 0` }}>
              <div className="yl">{year}</div>
              <div className="ms">
                {Array.from({ length: monthsInYear }, (_, month) => {
                  const index = firstMonth + month;
                  const value = getValue(barMetric, index);
                  const isCurrent = index === monthIndex;
                  const barHeight = value == null ? 0 : Math.max(MIN_BAR_HEIGHT, (value / max) * 100);
                  const className = ['mo', isCurrent && 'on', value == null && 'na'].filter(Boolean).join(' ');
                  return (
                    <button
                      key={index}
                      className={className}
                      type="button"
                      tabIndex={-1}
                      aria-label={`${monthName(index)}: ${formatNumber(value)}`}
                      aria-pressed={isCurrent}
                      onClick={() => onSelectMonth(index)}
                    >
                      <i style={{ height: `${barHeight}%` }} />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="key">
        <span>
          <i className="sw" style={{ background: 'var(--accent)' }} />
          <b>{t.keyLocal}</b>
        </span>
        <span>
          <i className="sw" style={{ background: 'var(--ts)' }} />
          <b>{t.keyTranship}</b>
        </span>
        <span>{t.keyShip}</span>
        <span>{t.keyCar}</span>
        <span>{t.keyBox}</span>
      </div>
    </div>
  );
}
