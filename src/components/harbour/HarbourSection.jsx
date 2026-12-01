import { useCallback, useEffect, useState } from 'react';
import { INITIAL_MONTH_INDEX, LAST_MONTH_INDEX, METRICS, hasMetric } from '../../data/portData';
import { PLAY_STEP_MS } from '../../data/harbourLayout';
import { useLanguage } from '../../i18n/LanguageContext';
import HarbourScene from './HarbourScene';
import Manifest from './Manifest';
import MonthLog from './MonthLog';

/** Metric shown by the month bars while no metric is opened. */
const DEFAULT_BAR_METRIC = hasMetric('teuTotal') ? 'teuTotal' : METRICS[0];

/** Keeps a month index inside the series (0 to LAST_MONTH_INDEX). */
const clampMonth = (index) => Math.max(0, Math.min(LAST_MONTH_INDEX, index));

/**
 * "Step into the harbour": the drawing, the manifest beside it and the month log under it.
 *
 * State:
 * - monthIndex:    month shown everywhere in this section.
 * - focusedMetric: metric opened (camera zoomed in), or null for the whole harbour.
 * - isPlaying:     whether the months are advancing on their own.
 */
export default function HarbourSection() {
  const { t, monthName } = useLanguage();
  const [monthIndex, setMonthIndex] = useState(INITIAL_MONTH_INDEX);
  const [focusedMetric, setFocusedMetric] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  /** Any manual month choice stops playback. */
  const jumpToMonth = useCallback((index) => {
    setIsPlaying(false);
    setMonthIndex(clampMonth(index));
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (monthIndex >= LAST_MONTH_INDEX) setMonthIndex(0); // start over from the beginning
    setIsPlaying(true);
  };

  // Playback: every PLAY_STEP_MS move one month on; one step after the last month, stop.
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setTimeout(() => {
      if (monthIndex >= LAST_MONTH_INDEX) setIsPlaying(false);
      else setMonthIndex(monthIndex + 1);
    }, PLAY_STEP_MS);
    return () => clearTimeout(timer);
  }, [isPlaying, monthIndex]);

  // Escape zooms back out to the whole harbour.
  useEffect(() => {
    if (!focusedMetric) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setFocusedMetric(null);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [focusedMetric]);

  const zoomOut = () => setFocusedMetric(null);

  return (
    <section className="band">
      <div className="wrap">
        <h2>{t.harbourTitle}</h2>
        <p className="hint">{t.harbourIntro}</p>

        <div className="stage">
          <div className="card scene">
            {/* On phones the drawing keeps a minimum width and scrolls sideways */}
            <div className="pan">
              <HarbourScene monthIndex={monthIndex} focusedMetric={focusedMetric} onSelectMetric={setFocusedMetric} />
            </div>
            <p className="panhint">{t.panHint}</p>
            <div className="mtag">{monthName(monthIndex)}</div>
            <button className="pill back" type="button" hidden={!focusedMetric} onClick={zoomOut}>
              {t.wholeHarbour}
            </button>
          </div>

          <Manifest
            monthIndex={monthIndex}
            focusedMetric={focusedMetric}
            onSelectMetric={setFocusedMetric}
            onClose={zoomOut}
            onSelectMonth={jumpToMonth}
          />
        </div>

        <MonthLog
          monthIndex={monthIndex}
          barMetric={focusedMetric || DEFAULT_BAR_METRIC}
          isPlaying={isPlaying}
          onTogglePlay={togglePlay}
          onStep={(direction) => jumpToMonth(monthIndex + direction)}
          onSelectMonth={jumpToMonth}
        />
      </div>
    </section>
  );
}
