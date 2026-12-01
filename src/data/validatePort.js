/**
 * Checks a port JSON file (src/ports/<port>.json) and lists every problem found.
 *
 * Used twice:
 * - by vite.config.js, so `npm run build` / `npm run dev` stop with a readable
 *   message instead of producing a broken page;
 * - by portData.js, so edits made while `npm run dev` is running are checked too.
 *
 * The format is described in src/ports/README.md.
 */

/** Every metric the page knows how to show, in display order. A port may have any subset. */
export const KNOWN_METRICS = ['vessels', 'teuTotal', 'teuLocal', 'teuTranship', 'goods', 'cars', 'passengers'];

/** Drawing scales every port must set (see settings.scales in the README). */
const REQUIRED_SCALES = ['vesselsPerShip', 'teuPerYardBox', 'carsPerCar', 'teuPerYearBox', 'goodsLightest', 'goodsHeaviest'];

const LANGUAGES = ['en', 'ar'];

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isText = (value) => typeof value === 'string' && value.trim() !== '';

/** Returns a list of problems (empty when the port is valid). */
export function findPortProblems(port) {
  const problems = [];
  const problem = (message) => problems.push(message);

  if (!isObject(port)) return ['The file must contain one JSON object.'];

  // Identity
  if (!isText(port.id)) problem('"id" must be a short name, e.g. "beirut".');
  checkPair(port.name, 'name', problem);
  checkPair(port.country, 'country', problem);

  // Monthly figures
  const metrics = isObject(port.metrics) ? port.metrics : {};
  if (!isObject(port.metrics)) problem('"metrics" must be an object of metric → year → monthly values.');
  const metricKeys = Object.keys(metrics);
  if (isObject(port.metrics) && metricKeys.length === 0) problem('"metrics" must contain at least one metric.');

  let referenceYears = null;
  for (const metric of metricKeys) {
    if (!KNOWN_METRICS.includes(metric)) {
      problem(`metrics.${metric} is not a known metric. Known metrics: ${KNOWN_METRICS.join(', ')}.`);
      continue;
    }
    const years = metrics[metric];
    if (!isObject(years)) {
      problem(`metrics.${metric} must be an object of year → monthly values.`);
      continue;
    }
    for (const [year, values] of Object.entries(years)) {
      const where = `metrics.${metric}.${year}`;
      if (!/^\d{4}$/.test(year)) problem(`${where}: the year must be four digits.`);
      if (!Array.isArray(values)) {
        problem(`${where} must be a list of monthly values.`);
        continue;
      }
      if (values.length > 12) problem(`${where} has ${values.length} values; a year has at most 12.`);
      values.forEach((value, i) => {
        if (value !== null && !(typeof value === 'number' && Number.isFinite(value) && value >= 0)) {
          problem(`${where}, month ${i + 1}: ${JSON.stringify(value)} is not a number (use null for "not published").`);
        }
      });
    }
    const yearList = Object.keys(years).sort().join(', ');
    if (referenceYears === null) referenceYears = { metric, yearList };
    else if (yearList !== referenceYears.yearList) {
      problem(`metrics.${metric} covers years ${yearList}, but metrics.${referenceYears.metric} covers ${referenceYears.yearList}. All metrics must cover the same years (use null for missing months).`);
    }
  }
  const years = referenceYears ? referenceYears.yearList.split(', ').map(Number) : [];
  years.forEach((year, i) => {
    if (i > 0 && year !== years[i - 1] + 1) problem(`Years must follow each other without gaps (${years[i - 1]} is followed by ${year}).`);
  });

  // Settings
  const scales = port.settings?.scales;
  if (!isObject(scales)) {
    problem('"settings.scales" is missing.');
  } else {
    for (const key of REQUIRED_SCALES) {
      if (!(typeof scales[key] === 'number' && scales[key] > 0)) problem(`settings.scales.${key} must be a positive number.`);
    }
    if (scales.goodsHeaviest <= scales.goodsLightest) problem('settings.scales.goodsHeaviest must be larger than goodsLightest.');
  }
  const openingMonth = port.settings?.openingMonth;
  if (openingMonth !== undefined) {
    const match = /^(\d{4})-(\d{2})$/.exec(openingMonth);
    if (!match || !years.includes(Number(match[1])) || Number(match[2]) < 1 || Number(match[2]) > 12) {
      problem(`settings.openingMonth must look like "2026-07" and fall inside the data (got ${JSON.stringify(openingMonth)}).`);
    }
  }
  const yardOpeningYear = port.settings?.yardOpeningYear;
  if (yardOpeningYear !== undefined && !years.includes(yardOpeningYear)) {
    problem(`settings.yardOpeningYear (${yardOpeningYear}) is not one of the data years.`);
  }

  // Hero figures
  if (!Array.isArray(port.headlineStats)) problem('"headlineStats" must be a list (it can be empty).');
  else {
    port.headlineStats.forEach((stat, i) => {
      const where = `headlineStats[${i}]`;
      if (!metricKeys.includes(stat?.metric)) problem(`${where}.metric must be one of this port's metrics (${metricKeys.join(', ')}).`);
      if (stat?.year !== 'all' && !years.includes(stat?.year)) problem(`${where}.year must be a data year or "all".`);
      checkPair(stat?.label, `${where}.label`, problem);
    });
  }

  // Page text
  const text = port.text;
  if (!isObject(text) || !isObject(text.en) || !isObject(text.ar)) {
    problem('"text" must contain an "en" and an "ar" object.');
  } else {
    const required = ['pageTitle', 'title', 'lede'];
    if (Array.isArray(port.stamps) && port.stamps.length > 0) required.push('stampsTitle');
    if (metricKeys.includes('passengers')) required.push('seatsTitle', 'seatsIntro', 'seatsPrompt');
    for (const lang of LANGUAGES) {
      for (const key of required) {
        if (!isText(text[lang][key])) problem(`text.${lang}.${key} is missing.`);
      }
    }
    const enKeys = Object.keys(text.en).sort().join(', ');
    const arKeys = Object.keys(text.ar).sort().join(', ');
    if (enKeys !== arKeys) problem(`text.en and text.ar must have the same keys (en: ${enKeys}; ar: ${arKeys}).`);
  }

  // Flip stamps
  if (!Array.isArray(port.stamps)) problem('"stamps" must be a list (it can be empty).');
  else {
    port.stamps.forEach((stamp, i) => {
      const where = `stamps[${i}]`;
      if (!isText(stamp?.icon)) problem(`${where}.icon is missing.`);
      if (!isText(stamp?.figure)) problem(`${where}.figure is missing.`);
      checkPair(stamp?.label, `${where}.label`, problem);
      checkPair(stamp?.detail, `${where}.detail`, problem);
    });
  }

  return problems;
}

/** Throws one error listing every problem, or does nothing when the port is valid. */
export function assertValidPort(port, fileName = 'the port file') {
  const problems = findPortProblems(port);
  if (problems.length > 0) {
    throw new Error(`${fileName} has ${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  }
}

/** A { "en": "…", "ar": "…" } pair with both languages filled in. */
function checkPair(pair, where, problem) {
  if (!isObject(pair) || !LANGUAGES.every((lang) => isText(pair[lang]))) {
    problem(`${where} must be { "en": "…", "ar": "…" } with both languages filled in.`);
  }
}
