import { useRef, useState } from 'react';
import { YEARS, sumYear } from '../data/portData';
import { TEU_PER_YEAR_BOX } from '../data/harbourLayout';
import { useLanguage } from '../i18n/LanguageContext';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { classNames } from '../utils/classNames';
import { formatNumber, formatPercent, percentChange } from '../utils/format';

/** The latest year only has January to July container figures published. */
const PARTIAL_YEAR = 2026;
const PARTIAL_YEAR_MONTHS = 7;

/** Year selected when the page opens: the last complete year. */
const INITIAL_YEAR = 2025;

/**
 * Filter buttons. `className` is added to the columns and the CSS fades the
 * other box type: 'fl' = local only, 'ft' = transshipment only, '' = all boxes.
 */
const FILTERS = [
  { className: '', labelKey: 'filterAll' },
  { className: 'fl', labelKey: 'filterLocal' },
  { className: 'ft', labelKey: 'filterTranship' },
];

/** The figure above each column: local only, transshipment only, or both added up. */
function columnTotal(filter, local, tranship) {
  if (filter === 'fl') return local;
  if (filter === 'ft') return tranship;
  return local + tranship;
}

/**
 * "The yard, year by year": one column of boxes per year (teal = local,
 * amber = transshipment), a filter, and a sentence about the selected year.
 */
export default function YardByYear() {
  const { t } = useLanguage();
  const [selectedYear, setSelectedYear] = useState(INITIAL_YEAR);
  const [filter, setFilter] = useState('');
  const columnsRef = useRef(null);
  const revealed = useRevealOnScroll(columnsRef);

  // 'go' starts the box-drop animation once the columns scroll into view.
  const columnsClass = classNames('ycols', revealed && 'go', filter);

  return (
    <section className="band" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <h2>{t.yardTitle}</h2>
        <p className="hint">{t.yardIntro}</p>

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

        <div className="card yards">
          <div className={columnsClass} ref={columnsRef}>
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
 * (one per TEU_PER_YEAR_BOX, teal local first, then amber transshipment)
 * and the year underneath.
 */
function YearColumn({ year, filter, isSelected, onSelect }) {
  const { t } = useLanguage();
  const local = sumYear('teuLocal', year);
  const tranship = sumYear('teuTranship', year);
  const localBoxes = Math.round(local / TEU_PER_YEAR_BOX);
  const transhipBoxes = Math.round(tranship / TEU_PER_YEAR_BOX);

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
        {year === PARTIAL_YEAR && <small>{t.partialYear}</small>}
      </span>
    </button>
  );
}

/** "2025: 944,242 TEU, … (x% transshipment). +24.0% on 2024." */
function YearSummary({ year }) {
  const { t, fill } = useLanguage();
  const local = sumYear('teuLocal', year);
  const tranship = sumYear('teuTranship', year);
  const total = local + tranship;

  let comparison;
  if (year === YEARS[0]) {
    comparison = t.yardFirstYear;
  } else if (year === PARTIAL_YEAR) {
    const sameMonthsLastYear = sumYear('teuTotal', year - 1, PARTIAL_YEAR_MONTHS);
    comparison = fill('yardComparisonPartial', { change: formatPercent(percentChange(total, sameMonthsLastYear)) });
  } else {
    const lastYear = sumYear('teuTotal', year - 1);
    comparison = fill('yardComparison', { change: formatPercent(percentChange(total, lastYear)), previousYear: year - 1 });
  }

  const summary = fill('yardSummary', {
    year,
    total: formatNumber(total),
    local: formatNumber(local),
    tranship: formatNumber(tranship),
    share: Math.round((tranship / total) * 100),
  });

  return `${summary} ${comparison}`;
}
