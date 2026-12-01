import { useRef, useState } from 'react';
import {
  HAS_CONTAINERS,
  HAS_CONTAINER_SPLIT,
  PARTIAL_YEAR,
  PARTIAL_YEAR_MONTHS,
  SCALES,
  YARD_OPENING_YEAR,
  YEARS,
  containerYearTotal,
  sumYear,
} from '../data/portData';
import { useLanguage } from '../i18n/LanguageContext';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { classNames } from '../utils/classNames';
import { formatNumber, formatPercent, percentChange } from '../utils/format';

/**
 * Filter buttons, shown only when containers are split into local and transshipment.
 * `className` is added to the columns and the CSS fades the other box type:
 * 'fl' = local only, 'ft' = transshipment only, '' = all boxes.
 */
const FILTERS = [
  { className: '', labelKey: 'filterAll' },
  { className: 'fl', labelKey: 'filterLocal' },
  { className: 'ft', labelKey: 'filterTranship' },
];

/** A year's container figures: local and transshipment when the port splits them, otherwise all "local". */
function yearFigures(year) {
  if (!HAS_CONTAINER_SPLIT) return { local: containerYearTotal(year), tranship: 0 };
  return { local: sumYear('teuLocal', year), tranship: sumYear('teuTranship', year) };
}

/** The figure above each column: local only, transshipment only, or both added up. */
function columnTotal(filter, local, tranship) {
  if (filter === 'fl') return local;
  if (filter === 'ft') return tranship;
  return local + tranship;
}

/**
 * "The yard, year by year": one column of boxes per year (teal = local,
 * amber = transshipment), a filter, and a sentence about the selected year.
 * Not shown for a port without container figures.
 */
export default function YardByYear() {
  return HAS_CONTAINERS ? <YardSection /> : null;
}

function YardSection() {
  const { t } = useLanguage();
  const [selectedYear, setSelectedYear] = useState(YARD_OPENING_YEAR);
  const [filter, setFilter] = useState('');
  const columnsRef = useRef(null);
  const revealed = useRevealOnScroll(columnsRef);

  // 'go' starts the box-drop animation once the columns scroll into view.
  const columnsClass = classNames('ycols', revealed && 'go', filter);

  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>{t.yardTitle}</h2>
        <p className="hint">{HAS_CONTAINER_SPLIT ? t.yardIntro : t.yardIntroTotal}</p>

        {HAS_CONTAINER_SPLIT && (
          <div className="seg">
            {FILTERS.map((option) => (
              <button
                key={option.labelKey}
                className="pill"
                type="button"
                aria-pressed={filter === option.className}
                onClick={() => setFilter(option.className)}
              >
                {t[option.labelKey]}
              </button>
            ))}
          </div>
        )}

        <div className="card yards">
          <div
            className={columnsClass}
            ref={columnsRef}
            style={{ gridTemplateColumns: `repeat(${YEARS.length}, minmax(0, 1fr))` }}
          >
            {YEARS.map((year) => (
              <YearColumn
                key={year}
                year={year}
                filter={filter}
                isSelected={year === selectedYear}
                onSelect={() => setSelectedYear(year)}
              />
            ))}
          </div>
          <p className="ynote">
            <YearSummary year={selectedYear} />
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * One year: its figure on top (following the filter), a stack of boxes
 * (one per settings.scales.teuPerYearBox, teal local first, then amber
 * transshipment) and the year underneath.
 */
function YearColumn({ year, filter, isSelected, onSelect }) {
  const { t, fill } = useLanguage();
  const { local, tranship } = yearFigures(year);
  const localBoxes = Math.round(local / SCALES.teuPerYearBox);
  const transhipBoxes = Math.round(tranship / SCALES.teuPerYearBox);

  return (
    <button className={`ycol${isSelected ? ' on' : ''}`} type="button" aria-pressed={isSelected} onClick={onSelect}>
      <span className="yt">{formatNumber(columnTotal(filter, local, tranship))}</span>
      <span className="stk">
        {Array.from({ length: localBoxes + transhipBoxes }, (_, i) => (
          // --d staggers each box's drop animation.
          <i key={i} className={i >= localBoxes ? 'b t' : 'b'} style={{ '--d': i }} />
        ))}
      </span>
      <span className="yy">
        {year}
        {year === PARTIAL_YEAR && (
          // e.g. "Jan – Jul": the months published so far
          <small>{fill('partialYear', { firstMonth: t.monthsShort[0], lastMonth: t.monthsShort[PARTIAL_YEAR_MONTHS - 1] })}</small>
        )}
      </span>
    </button>
  );
}

/** "2025: 944,242 TEU, … (x% transshipment). +24.0% on 2024." */
function YearSummary({ year }) {
  const { t, fill } = useLanguage();
  const { local, tranship } = yearFigures(year);
  const total = local + tranship;

  let comparison;
  if (year === YEARS[0]) {
    comparison = t.yardFirstYear;
  } else if (year === PARTIAL_YEAR) {
    // Compare with the same months of the year before.
    const sameMonthsLastYear = containerYearTotal(year - 1, PARTIAL_YEAR_MONTHS);
    comparison = fill('yardComparisonPartial', {
      firstMonth: t.months[0],
      lastMonth: t.months[PARTIAL_YEAR_MONTHS - 1],
      change: formatPercent(percentChange(total, sameMonthsLastYear)),
      previousYear: year - 1,
    });
  } else {
    const lastYear = containerYearTotal(year - 1);
    comparison = fill('yardComparison', { change: formatPercent(percentChange(total, lastYear)), previousYear: year - 1 });
  }

  const summary = HAS_CONTAINER_SPLIT
    ? fill('yardSummary', {
        year,
        total: formatNumber(total),
        local: formatNumber(local),
        tranship: formatNumber(tranship),
        share: Math.round((tranship / total) * 100),
      })
    : fill('yardSummaryTotal', { year, total: formatNumber(total) });

  return `${summary} ${comparison}`;
}
