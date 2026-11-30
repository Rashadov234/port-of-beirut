import { METRICS, getValue, recordMonthIndex, yearToDate } from '../../data/portData';
import { HOTSPOTS } from '../../data/harbourLayout';
import { METRIC_NAMES, METRIC_NOTES, METRIC_UNITS } from '../../i18n/translations';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatNumber, percentChange } from '../../utils/format';
import ChangeBadge from '../ChangeBadge';
import Sparkline from './Sparkline';

/**
 * The card beside the harbour.
 * With no metric open it is the "harbour log": every metric for the month.
 * With a metric open it shows that metric in detail.
 */
export default function Manifest({ monthIndex, focusedMetric, onSelectMetric, onClose, onSelectMonth }) {
  return (
    <aside className="card manifest" id="man" aria-live="polite">
      {focusedMetric ? (
        <MetricDetail
          metric={focusedMetric}
          monthIndex={monthIndex}
          onClose={onClose}
          onSelectMonth={onSelectMonth}
        />
      ) : (
        <HarbourLog monthIndex={monthIndex} onSelectMetric={onSelectMetric} />
      )}
    </aside>
  );
}

function ManifestHeader({ title, monthIndex }) {
  const { monthName } = useLanguage();
  return (
    <div className="mh">
      <span>{title}</span>
      <b>{monthName(monthIndex)}</b>
    </div>
  );
}

/** One row per metric with the month's value and the change on a year earlier. */
function HarbourLog({ monthIndex, onSelectMetric }) {
  const { t, pick } = useLanguage();

  return (
    <>
      <ManifestHeader title={t.harbourLog} monthIndex={monthIndex} />
      <div className="mb">
        {METRICS.map((metric) => {
          const value = getValue(metric, monthIndex);
          const lastYear = getValue(metric, monthIndex - 12);
          return (
            <button key={metric} className="row" type="button" data-k={metric} onClick={() => onSelectMetric(metric)}>
              <span>{HOTSPOTS[metric].icon}</span>
              <span>{pick(METRIC_NAMES[metric])}</span>
              <span className="rv">
                <b>{formatNumber(value)}</b>
                <ChangeBadge percent={percentChange(value, lastYear)} />
              </span>
            </button>
          );
        })}
        <p className="fine">{t.manifestHint}</p>
      </div>
    </>
  );
}

/** A single metric: big figure, comparisons, record month and a sparkline. */
function MetricDetail({ metric, monthIndex, onClose, onSelectMonth }) {
  const { t, pick, fill, monthName } = useLanguage();

  const value = getValue(metric, monthIndex);
  const lastYear = getValue(metric, monthIndex - 12);
  const ytd = yearToDate(metric, monthIndex);
  const record = recordMonthIndex(metric);
  const name = pick(METRIC_NAMES[metric]);
  const note = METRIC_NOTES[metric];

  return (
    <>
      <ManifestHeader title={`${HOTSPOTS[metric].icon} ${name}`} monthIndex={monthIndex} />
      <div className="mb">
        {note && <p className="note">{pick(note)}</p>}

        <div className="big">
          {value == null ? (
            <small>{t.notYetPublished}</small>
          ) : (
            <>
              {formatNumber(value)} <small>{pick(METRIC_UNITS[metric])}</small>
            </>
          )}
        </div>

        <p className="enc">
          <b>{t.inHarbour}:</b> {t.inHarbourExplainer[metric]}
        </p>

        <dl>
          <div>
            <dt>{t.sameMonthLastYear}</dt>
            <dd>
              {formatNumber(lastYear)} <ChangeBadge percent={percentChange(value, lastYear)} />
            </dd>
          </div>
          {ytd.monthsCounted > 0 && (
            <div>
              <dt>{fill('yearToDate', { year: ytd.year, months: ytd.monthsCounted })}</dt>
              <dd>
                {formatNumber(ytd.total)} <ChangeBadge percent={percentChange(ytd.total, ytd.previousTotal)} />
              </dd>
            </div>
          )}
          <div>
            <dt>{t.recordMonth}</dt>
            <dd>
              {monthName(record)} · {formatNumber(getValue(metric, record))}
            </dd>
          </div>
        </dl>

        <Sparkline metric={metric} monthIndex={monthIndex} label={name} onSelectMonth={onSelectMonth} />
        <p className="fine">{t.sparkHint}</p>

        <p>
          <button className="pill" type="button" id="mback" onClick={onClose}>
            {t.wholeHarbour}
          </button>
        </p>
      </div>
    </>
  );
}
