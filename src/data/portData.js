/**
 * The port this build is for, and helpers to read its monthly figures.
 *
 * `@port` is the JSON file chosen in vite.config.js (src/ports/<HARBOUR>.json,
 * Beirut by default). Everything below is derived from it, so the components
 * work the same for any port. The file format is described in src/ports/README.md.
 *
 * Throughout the app a month is addressed by one number, the "month index":
 * 0 = January of the first year, 12 = January of the second year, and so on.
 */
import port from '@port';
import { KNOWN_METRICS, assertValidPort } from './validatePort';
import { formatNumber } from '../utils/format';

assertValidPort(port, `src/ports/${port.id}.json`);

/** metric → year → monthly values (January first, null = not published). */
export const MONTHLY_DATA = port.metrics;

/** Metrics this port publishes, in display order (manifest lines, hotspots). */
export const METRICS = KNOWN_METRICS.filter((metric) => metric in MONTHLY_DATA);

export const hasMetric = (metric) => METRICS.includes(metric);

/** Container figures are split into local and transshipment (two yard stacks, filters…). */
export const HAS_CONTAINER_SPLIT = hasMetric('teuLocal') && hasMetric('teuTranship');

/** The port publishes container figures in some form (total or split). */
export const HAS_CONTAINERS = HAS_CONTAINER_SPLIT || hasMetric('teuTotal');

/** Data years, oldest first, e.g. [2022, 2023, 2024, 2025, 2026]. */
export const YEARS = Object.keys(MONTHLY_DATA[METRICS[0]]).map(Number).sort((a, b) => a - b);

export const yearOfMonthIndex = (monthIndex) => YEARS[Math.floor(monthIndex / 12)];
export const monthOfMonthIndex = (monthIndex) => monthIndex % 12;
export const monthIndexOf = (year, month) => (year - YEARS[0]) * 12 + month;

/** Value of a metric for a month, or null if the port has no such metric or the month is unpublished. */
function rawValue(metric, monthIndex) {
  return MONTHLY_DATA[metric]?.[yearOfMonthIndex(monthIndex)]?.[monthOfMonthIndex(monthIndex)] ?? null;
}

const ALL_MONTHS = Array.from({ length: YEARS.length * 12 }, (_, i) => i);

/** Number of months shown: up to the last month where any metric has a figure. */
export const MONTH_COUNT = Math.max(...ALL_MONTHS.filter((i) => METRICS.some((m) => rawValue(m, i) != null))) + 1;
export const LAST_MONTH_INDEX = MONTH_COUNT - 1;

/**
 * Month the page opens on: settings.openingMonth ("2026-07") if set,
 * otherwise the latest month where every metric is published.
 */
export const INITIAL_MONTH_INDEX = (() => {
  const opening = port.settings.openingMonth;
  if (opening) {
    const [year, month] = opening.split('-').map(Number);
    return Math.min(monthIndexOf(year, month - 1), LAST_MONTH_INDEX);
  }
  const complete = ALL_MONTHS.filter((i) => i < MONTH_COUNT && METRICS.every((m) => rawValue(m, i) != null));
  return complete.length ? complete[complete.length - 1] : LAST_MONTH_INDEX;
})();

/** Value of a metric for a month index, or null when out of range, unpublished or not published by this port. */
export function getValue(metric, monthIndex) {
  if (monthIndex < 0 || monthIndex >= MONTH_COUNT) return null;
  return rawValue(metric, monthIndex);
}

/** Sum of the first `monthCount` months of a year (missing months count as 0). */
export function sumYear(metric, year, monthCount = 12) {
  const values = MONTHLY_DATA[metric]?.[year] ?? [];
  return values.slice(0, monthCount).reduce((total, value) => total + (value ?? 0), 0);
}

/** Largest value of a metric over the whole series (never 0, so it can be divided by). */
export function seriesMax(metric) {
  const values = Array.from({ length: MONTH_COUNT }, (_, i) => getValue(metric, i) ?? 0);
  return Math.max(...values) || 1;
}

/** Month index holding the highest value of a metric (the first one, on a tie). */
export function recordMonthIndex(metric) {
  let record = 0;
  for (let i = 0; i < MONTH_COUNT; i++) {
    if ((getValue(metric, i) ?? -1) > (getValue(metric, record) ?? -1)) record = i;
  }
  return record;
}

/**
 * Year-to-date total up to the given month, and the same months of the year before.
 * Only months that have been published this year are counted on both sides.
 */
export function yearToDate(metric, monthIndex) {
  const year = yearOfMonthIndex(monthIndex);
  const lastMonth = monthOfMonthIndex(monthIndex);
  let total = 0;
  let previousTotal = 0;
  let monthsCounted = 0;

  for (let month = 0; month <= lastMonth; month++) {
    const current = getValue(metric, monthIndexOf(year, month));
    const previous = getValue(metric, monthIndexOf(year - 1, month));
    if (current == null) continue;
    total += current;
    monthsCounted++;
    if (previous != null) previousTotal += previous;
  }

  return { year, total, previousTotal, monthsCounted };
}

/* ------------------------------------------------------------------------
 * Containers by year ("The yard, year by year")
 * ---------------------------------------------------------------------- */

/** Container total for the first `monthCount` months of a year: local + transshipment, or the published total. */
export function containerYearTotal(year, monthCount = 12) {
  return HAS_CONTAINER_SPLIT
    ? sumYear('teuLocal', year, monthCount) + sumYear('teuTranship', year, monthCount)
    : sumYear('teuTotal', year, monthCount);
}

/** The metric that says how many container months are published. */
const CONTAINER_METRIC = HAS_CONTAINER_SPLIT ? 'teuLocal' : 'teuTotal';

/** Number of published container months in a year (counted from January). */
function publishedContainerMonths(year) {
  const values = MONTHLY_DATA[CONTAINER_METRIC]?.[year] ?? [];
  const firstGap = values.findIndex((value) => value == null);
  return firstGap === -1 ? values.length : firstGap;
}

/** The latest year, if its container figures stop before December; otherwise null. */
export const PARTIAL_YEAR = (() => {
  const lastYear = YEARS[YEARS.length - 1];
  return HAS_CONTAINERS && publishedContainerMonths(lastYear) < 12 ? lastYear : null;
})();

/** How many months of PARTIAL_YEAR are published (e.g. 7 = January to July). */
export const PARTIAL_YEAR_MONTHS = PARTIAL_YEAR ? publishedContainerMonths(PARTIAL_YEAR) : 12;

/** Year selected in the yard when the page opens: settings.yardOpeningYear, or the last complete year. */
export const YARD_OPENING_YEAR =
  port.settings.yardOpeningYear ?? YEARS.filter((year) => year !== PARTIAL_YEAR).pop() ?? YEARS[0];

/* ------------------------------------------------------------------------
 * Port settings and editorial content
 * ---------------------------------------------------------------------- */

/** Port and country names: { en, ar }. */
export const PORT_NAME = port.name;
export const COUNTRY_NAME = port.country;

/** How many real units one drawn item stands for, and the cargo ship's sinking range. */
export const SCALES = port.settings.scales;

/** Hero figures, with the value computed from the data and the label from the JSON. */
export const HEADLINE_STATS = port.headlineStats.map((stat) => {
  const total = stat.year === 'all' ? YEARS.reduce((sum, year) => sum + sumYear(stat.metric, year), 0) : sumYear(stat.metric, stat.year);
  return { value: formatNumber(total), label: stat.label };
});

/** The flip stamps: { icon, figure, label: {en, ar}, detail: {en, ar} }. */
export const STAMPS = port.stamps;

/** Port-specific text per language; it overrides the shared text in translations.js. */
export const PORT_TEXT = port.text;
