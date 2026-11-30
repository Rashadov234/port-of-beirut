/**
 * Monthly figures for the Port of Beirut (CAMALL reports, issued 4 November 2026).
 *
 * Each metric maps a year to its monthly values, January first.
 * `null` means the figure has not been published yet.
 *
 * Throughout the app a month is addressed by one number, the "month index":
 *   0 = January 2022, 12 = January 2023, ... 55 = August 2026.
 */
export const MONTHLY_DATA = {
  vessels: {
    2022: [155, 154, 155, 167, 143, 133, 168, 162, 159, 158, 150, 163],
    2023: [145, 147, 177, 147, 151, 165, 180, 190, 182, 178, 158, 170],
    2024: [174, 179, 191, 163, 167, 189, 184, 181, 163, 157, 141, 152],
    2025: [180, 155, 189, 163, 172, 148, 186, 170, 171, 185, 156, 167],
    2026: [149, 151, 142, 148, 153, 138, 152, 162],
  },
  teuTotal: {
    2022: [49976, 54237, 57865, 59275, 56301, 57843, 59645, 70867, 63817, 64008, 60510, 60755],
    2023: [57770, 58537, 64107, 63014, 73606, 74860, 81434, 89492, 58961, 77848, 57707, 70353],
    2024: [59764, 56765, 62417, 46715, 69349, 76949, 72298, 69609, 61558, 65419, 60131, 59113],
    2025: [64633, 46390, 68785, 71629, 78657, 75535, 97957, 79173, 80718, 92980, 85731, 102054],
    2026: [91101, 76783, 74381, 70381, 85365, 73626, 70399, null],
  },
  teuLocal: {
    2022: [39234, 45001, 46364, 47426, 45614, 45825, 48657, 57741, 51849, 50089, 45226, 45688],
    2023: [40561, 40860, 45716, 41620, 50800, 46110, 43624, 50893, 42968, 57866, 41248, 47970],
    2024: [41756, 35658, 45293, 35035, 50578, 53372, 53766, 51926, 48410, 53522, 45024, 44801],
    2025: [45670, 39127, 51909, 56886, 66741, 57196, 70695, 62607, 64742, 62311, 57358, 64147],
    2026: [64617, 52443, 57400, 59615, 59580, 48661, 50633, null],
  },
  teuTranship: {
    2022: [10742, 9236, 11501, 11849, 10687, 12018, 10988, 13126, 11968, 13919, 15284, 15067],
    2023: [17209, 17677, 18391, 21394, 22806, 28750, 37810, 38599, 15993, 19982, 16459, 22383],
    2024: [18008, 21107, 17124, 11680, 18771, 23577, 18532, 17683, 13148, 11897, 15107, 14312],
    2025: [18963, 7263, 16876, 14743, 11916, 18339, 27262, 16566, 15976, 30669, 28373, 37907],
    2026: [26484, 24340, 16981, 10766, 25785, 24965, 19766, null],
  },
  goods: {
    2022: [492, 457, 474, 536, 474, 996, 989, 788, 588, 496, 860, 857],
    2023: [378, 476, 481, 426, 517, 557, 543, 560, 496, 549, 423, 519],
    2024: [432, 471, 641, 374, 653, 532, 558, 475, 451, 581, 379, 452],
    2025: [489, 452, 610, 604, 802, 657, 766, 647, 827, 534, 722, 697],
    2026: [555, 606, 553, 629, 559, 806, 557, 520],
  },
  cars: {
    2022: [1066, 897, 1708, 2078, 2477, 2717, 2633, 2496, 1260, 3316, 2993, 2963],
    2023: [996, 1664, 2468, 2122, 3853, 2006, 1460, 2849, 2229, 3365, 836, 1284],
    2024: [1860, 1388, 1388, 2268, 1468, 1833, 199, 2513, 2874, 1296, 1928, 1112],
    2025: [860, 1638, 547, 1746, 1428, 1170, 2640, 2986, 1982, 2482, 2386, 2762],
    2026: [2083, 1817, 1811, 2618, 2102, 1458, 1277, 1360],
  },
  passengers: {
    2022: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 348],
    2023: [364, 0, 0, 72, 0, 0, 0, 0, 0, 0, 0, 0],
    2024: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    2025: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    2026: [0, 0, 0, 0, 0, 0, 0, 0],
  },
};

export const YEARS = [2022, 2023, 2024, 2025, 2026];

/** January 2022 to August 2026. */
export const MONTH_COUNT = 56;
export const LAST_MONTH_INDEX = MONTH_COUNT - 1;

/** The page opens on July 2026, the latest month with every figure published. */
export const INITIAL_MONTH_INDEX = 54;

/** Order of the metrics in the manifest and of the hotspots in the harbour. */
export const METRICS = ['vessels', 'teuTotal', 'teuLocal', 'teuTranship', 'goods', 'cars', 'passengers'];

export const DASHBOARD_URL = 'https://elgherbal.org/en/dashboards/port';

export const yearOfMonthIndex = (monthIndex) => YEARS[Math.floor(monthIndex / 12)];
export const monthOfMonthIndex = (monthIndex) => monthIndex % 12;
export const monthIndexOf = (year, month) => (year - YEARS[0]) * 12 + month;

/** Value of a metric for a month index, or null when out of range or unpublished. */
export function getValue(metric, monthIndex) {
  if (monthIndex < 0 || monthIndex >= MONTH_COUNT) return null;
  const year = yearOfMonthIndex(monthIndex);
  return MONTHLY_DATA[metric][year][monthOfMonthIndex(monthIndex)] ?? null;
}

/** Sum of the first `monthCount` months of a year (missing months count as 0). */
export function sumYear(metric, year, monthCount = 12) {
  return MONTHLY_DATA[metric][year].slice(0, monthCount).reduce((total, value) => total + (value ?? 0), 0);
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
