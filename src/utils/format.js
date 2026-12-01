/** 1234567 → "1,234,567". null → "—". Always uses Western digits, in both languages. */
export function formatNumber(value) {
  return value == null ? '—' : Math.round(value).toLocaleString('en-US');
}

/** Percentage change from `previous` to `current`, or null when it can't be computed. */
export function percentChange(current, previous) {
  if (current == null || previous == null || !previous) return null;
  return ((current - previous) / previous) * 100;
}

/** 7.62 → "+7.6%", -12.3 → "−12.3%" (true minus sign), null → "". */
export function formatPercent(percent) {
  if (percent == null) return '';
  return (percent >= 0 ? '+' : '−') + Math.abs(percent).toFixed(1) + '%';
}

/**
 * fillTemplate('{year} so far', { year: 2026 }) → "2026 so far"
 * Placeholders without a value are left as they are, so a text can be filled in two steps.
 */
export function fillTemplate(template, values) {
  return template.replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
}
